import assert from "node:assert/strict";
import test from "node:test";

class Element {
  constructor(localName) {
    this.localName = localName;
  }

  querySelector(name) {
    return this.child?.localName === name ? this.child : null;
  }

  remove() {
    this.removed = true;
  }
}

class Script extends Element {}

function mockEmbed(t) {
  const document = new EventTarget();
  let script;
  document.head = {
    appendChild(element) {
      script = element;
      return element;
    },
  };
  document.createElement = name => new Script(name);
  const window = { document };
  for (const [name, value] of Object.entries({
    document, window, HTMLElement: Element, HTMLScriptElement: Script,
  })) {
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, value });
    t.after(() => {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else delete globalThis[name];
    });
  }

  function dispatch(type, target = script) {
    const event = new Event(type);
    Object.defineProperty(event, "target", { value: target });
    document.dispatchEvent(event);
  }

  const commands = [];
  const callbacks = new Map();
  const frames = new Set();
  function load() {
    // The embed drains the SDK stub and forwards subsequent pushes to its API.
    const queue = window.Cal.q;
    const execute = ([action, argument]) => {
      commands.push(action);
      if (action === "on") callbacks.set(argument.action, argument.callback);
      if (action === "off" && callbacks.get(argument.action) === argument.callback) {
        callbacks.delete(argument.action);
      }
    };
    window.Cal.instance = { constructor: { iframesByNamespace: { "": frames } } };
    queue.splice(0).forEach(execute);
    queue.push = execute;
    dispatch("load");
  }

  function attachModal() {
    const modal = new Element("cal-modal-box");
    modal.child = new Element("iframe");
    frames.add(modal.child);
    return modal;
  }

  function emit(iframe, action, data) {
    if (frames.has(iframe) && !iframe.removed) callbacks.get(action)?.({ detail: { data } });
  }

  return { commands, callbacks, dispatch, load, frames, attachModal, emit };
}

const trigger = { href: "https://cal.com/example/30min", isConnected: true, focus() {} };

test("a dismissed iframe cannot deliver readiness or failure to a booking retry", async t => {
  const embed = mockEmbed(t);
  const { openBookingDialog } = await import("../src/components/booking-dialog.ts");
  const controller = new AbortController();
  const onReady = t.mock.fn();
  const onFailure = t.mock.fn();
  const pending = openBookingDialog(trigger, {
    signal: controller.signal,
    calendarReady: false,
    onReady,
    onFailure,
    onDismiss: () => assert.fail("Dismissed before any modal opened"),
  });
  await Promise.resolve();
  controller.abort();
  embed.load();
  await pending;
  assert.equal(embed.commands.includes("modal"), false);
  assert.equal(embed.callbacks.size, 0);

  const reopened = new AbortController();
  const onDismiss = t.mock.fn(() => reopened.abort());
  await openBookingDialog(trigger, {
    signal: reopened.signal, calendarReady: false, onReady, onFailure, onDismiss,
  });
  assert.equal(embed.commands.at(-1), "modal");
  embed.dispatch("close", new Element("dialog"));
  assert.equal(onDismiss.mock.callCount(), 0);
  const modal = embed.attachModal();
  embed.dispatch("close", modal);
  embed.dispatch("close", modal);
  assert.equal(onDismiss.mock.callCount(), 1);
  assert.equal(modal.removed, true);
  assert.equal(modal.child.removed, true);
  assert.equal(embed.frames.size, 0);
  assert.equal(embed.callbacks.size, 0);

  const retry = new AbortController();
  await openBookingDialog(trigger, {
    signal: retry.signal, calendarReady: false, onReady, onFailure, onDismiss: () => retry.abort(),
  });
  const activeModal = embed.attachModal();
  embed.emit(modal.child, "linkFailed");
  embed.emit(modal.child, "linkReady");
  assert.equal(onReady.mock.callCount(), 0);
  assert.equal(onFailure.mock.callCount(), 0);
  assert.equal(activeModal.removed, undefined);
  embed.emit(activeModal.child, "linkReady");
  embed.emit(activeModal.child, "linkFailed");
  assert.equal(onReady.mock.callCount(), 1);
  assert.equal(onFailure.mock.callCount(), 1);
  retry.abort();
  assert.equal(embed.callbacks.size, 0);
});

test("only a fresh accepted booking confirms once, including after the calendar becomes ready", async t => {
  const embed = mockEmbed(t);
  const { openBookingDialog } = await import("../src/components/booking-dialog.ts?confirmation");
  const opening = new AbortController();
  const onConfirmed = t.mock.fn();
  const callbacks = {
    signal: opening.signal, calendarReady: false, onReady: () => opening.abort(),
    onFailure: () => assert.fail("Failed embed"), onDismiss: () => opening.abort(), onConfirmed,
  };
  const pending = openBookingDialog(trigger, callbacks);
  embed.load();
  await pending;

  const { child: iframe } = embed.attachModal();
  embed.emit(iframe, "linkReady");
  assert.equal(onConfirmed.mock.callCount(), 0);
  embed.emit(iframe, "bookingSuccessfulV2", { uid: "fixture", status: "PENDING" });
  embed.emit(iframe, "bookingSuccessfulV2", { status: "ACCEPTED" });
  embed.emit(iframe, "dryRunBookingSuccessfulV2", { uid: "fixture", status: "ACCEPTED" });
  embed.emit(iframe, "rescheduleBookingSuccessfulV2", { uid: "fixture", status: "ACCEPTED" });
  assert.equal(onConfirmed.mock.callCount(), 0);

  embed.emit(iframe, "bookingSuccessfulV2", { uid: "fixture", status: "ACCEPTED" });
  await openBookingDialog(trigger, { ...callbacks, calendarReady: true, signal: new AbortController().signal });
  embed.emit(iframe, "bookingSuccessfulV2", { uid: "fixture", status: "ACCEPTED" });
  assert.equal(onConfirmed.mock.callCount(), 1);
  assert.deepEqual(onConfirmed.mock.calls[0].arguments, []);
  embed.emit(iframe, "bookingSuccessfulV2", { uid: "another-fixture", status: "accepted" });
  assert.equal(onConfirmed.mock.callCount(), 2);
});

test("an embed script error rejects the pending open for the direct-link fallback", async t => {
  const embed = mockEmbed(t);
  const { openBookingDialog } = await import("../src/components/booking-dialog.ts?script-error");
  const pending = openBookingDialog(trigger, {
    signal: new AbortController().signal,
    calendarReady: false,
    onReady: () => assert.fail("Failed embed reported ready"),
    onFailure: () => assert.fail("Failed embed emitted a modal error"),
    onDismiss: () => assert.fail("Failed embed emitted a modal dismissal"),
  });
  embed.dispatch("error");
  await assert.rejects(pending, /Cal embed script failed to load/);
});
