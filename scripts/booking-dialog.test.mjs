import assert from "node:assert/strict";
import test from "node:test";

class Element {
  constructor(localName) {
    this.localName = localName;
  }

  setAttribute(name, value) {
    this[name] = value;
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
  function load() {
    // The embed drains the SDK stub and forwards subsequent pushes to its API.
    const queue = window.Cal.q;
    const execute = ([action, argument]) => {
      commands.push(action);
      if (action === "on") callbacks.set(argument.action, argument.callback);
      if (action === "off") callbacks.delete(argument.action);
    };
    queue.splice(0).forEach(execute);
    queue.push = execute;
    dispatch("load");
  }

  return { commands, callbacks, dispatch, load };
}

const trigger = { href: "https://cal.com/example/30min", isConnected: true, focus() {} };

test("canceled script waits never open a modal and late readiness keeps a dismissed modal closed", async t => {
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
  const modal = new Element("cal-modal-box");
  embed.dispatch("close", modal);
  embed.dispatch("close", modal);
  assert.equal(onDismiss.mock.callCount(), 1);
  assert.notEqual(embed.callbacks.get("linkReady"), onReady);
  assert.notEqual(embed.callbacks.get("linkFailed"), onFailure);

  modal.setAttribute("state", "loaded");
  embed.callbacks.get("linkReady")();
  assert.equal(modal.state, "closed");
  assert.equal(embed.callbacks.size, 0);
  assert.equal(onReady.mock.callCount(), 0);
  assert.equal(onFailure.mock.callCount(), 0);

  const retry = new AbortController();
  await openBookingDialog(trigger, {
    signal: retry.signal, calendarReady: false, onReady, onFailure, onDismiss: () => retry.abort(),
  });
  embed.dispatch("close", modal);
  const next = new AbortController();
  await openBookingDialog(trigger, {
    signal: next.signal, calendarReady: false, onReady, onFailure, onDismiss,
  });
  assert.equal(embed.callbacks.get("linkReady"), onReady);
  assert.equal(embed.callbacks.get("linkFailed"), onFailure);
  next.abort();
  assert.equal(embed.callbacks.size, 0);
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
