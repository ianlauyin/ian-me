import {createSignal, For, onCleanup} from "solid-js";
import {AGENT_LOG, type LogLine} from "../content";
import "./index.css";
import type {JSX} from "@solidjs/web";

const LINE_DELAY_MS = 1100;
const RESTART_DELAY_MS = 4000;
const WHO_LABELS: Record<LogLine["who"], string> = {ian: "ian ›", agent: "agent ›", done: "✓"};

export function AgentLog(): JSX.Element {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const [shown, setShown] = createSignal(reducedMotion ? AGENT_LOG.length : 1);

    let timer: ReturnType<typeof setTimeout> | undefined;

    const tick = (): void => {
        const next = setShown(count => (count >= AGENT_LOG.length ? 1 : count + 1));
        timer = setTimeout(tick, next >= AGENT_LOG.length ? RESTART_DELAY_MS : LINE_DELAY_MS);
    };

    if (!reducedMotion) {
        timer = setTimeout(tick, LINE_DELAY_MS);
    }
    onCleanup(() => clearTimeout(timer));

    return (
        <figure class="profile-agent-log" aria-label="Example of an agent using the harness">
            <div class="bar" aria-hidden="true">
                <span />
                <span />
                <span />
                <p>~/ian/log-server — harness demo</p>
            </div>
            <ol class="lines">
                <For each={AGENT_LOG.slice(0, shown())}>
                    {(line: LogLine): JSX.Element => (
                        <li class={line.who}>
                            <span class="who">{WHO_LABELS[line.who]}</span>
                            <span>{line.text}</span>
                        </li>
                    )}
                </For>
                <li class="cursor" aria-hidden="true">
                    <span class="who">ian ›</span>
                    <span class="caret" />
                </li>
            </ol>
        </figure>
    );
}
