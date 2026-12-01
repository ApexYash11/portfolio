"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function FocusReplay() {
  const [fixed, setFixed] = useState(false);

  return (
    <figure className="ah-replay" aria-label="Terminal focus behavior comparison">
      <div className="ah-replay-top"><span>REPLAY THE BUG</span><span>ILLUSTRATED</span></div>
      <div className="ah-terminal">
        <div className="ah-terminal-tabs"><span>Chat</span><strong>Terminal</strong></div>
        <div className="ah-terminal-body" aria-live="polite">
          <div><span className="ah-prompt">$</span> {fixed ? "git status" : <span className="ah-ghost">git status</span>}<i className={fixed ? "ah-caret active" : "ah-caret"} aria-hidden="true" /></div>
          <p>{fixed ? "Focus restored. The terminal receives your keystrokes." : "Focus stayed outside the pane. The command was not entered."}</p>
        </div>
      </div>
      <div className="ah-replay-controls" role="group" aria-label="Compare focus behavior">
        <Button type="button" variant="ghost" aria-pressed={!fixed} onClick={() => setFixed(false)}>Before</Button>
        <Button type="button" variant="ghost" aria-pressed={fixed} onClick={() => setFixed(true)}>After</Button>
      </div>
      <figcaption>Behavior diagram, not a recording. <a href="https://github.com/OrchestratorInc/agent-orchestrator/pull/6167">Merged PR and test notes</a></figcaption>
    </figure>
  );
}
