import {For} from "solid-js";
import {AgentLog} from "./AgentLog";
import {FOOTNOTE, INTRO, LINKS, type Link, LOOP, NAME, PROJECTS, type Project, ROLE, STATUS, type Step, TAGLINE, TOOLS, type ToolGroup} from "./content";
import "./index.css";
import type {JSX} from "@solidjs/web";

export function Profile(): JSX.Element {
    return (
        <main id="profile" class="profile">
            <header class="hero">
                <div class="hello">
                    <p class="role">
                        <span class="status">
                            <span class="dot" aria-hidden="true" />
                            {STATUS}
                        </span>
                        {ROLE}
                    </p>
                    <h1>
                        I'm {NAME}{" "}
                        <span class="wave" aria-hidden="true">
                            👋
                        </span>
                    </h1>
                    <p class="tagline">
                        {TAGLINE.before}
                        <mark>{TAGLINE.highlight}</mark>
                        {TAGLINE.after}
                    </p>
                    <p class="intro">{INTRO}</p>
                    <nav class="links" aria-label="Profile links">
                        <For each={LINKS}>
                            {(link: Link): JSX.Element => (
                                <a href={link.href} target="_blank" rel="noreferrer">
                                    {link.label} ↗
                                </a>
                            )}
                        </For>
                    </nav>
                </div>
                <AgentLog />
            </header>

            <section class="block" aria-labelledby="profile-loop">
                <h2 id="profile-loop">
                    <span aria-hidden="true">🔁 </span>How my harness works
                </h2>
                <ol class="loop">
                    <For each={LOOP}>
                        {(step: Step): JSX.Element => (
                            <li>
                                <h3>{step.title}</h3>
                                <p>{step.text}</p>
                            </li>
                        )}
                    </For>
                </ol>
            </section>

            <section class="block" aria-labelledby="profile-projects">
                <h2 id="profile-projects">
                    <span aria-hidden="true">🚀 </span>Projects that support the harness
                </h2>
                <ul class="projects">
                    <For each={PROJECTS}>
                        {(project: Project): JSX.Element => (
                            <li>
                                <span class="icon" aria-hidden="true">
                                    {project.icon}
                                </span>
                                <h3>{project.name}</h3>
                                <p class="stack">{project.stack}</p>
                                <p class="summary">{project.summary}</p>
                            </li>
                        )}
                    </For>
                </ul>
            </section>

            <section class="block" aria-labelledby="profile-tools">
                <h2 id="profile-tools">
                    <span aria-hidden="true">🧰 </span>Harness and agents
                </h2>
                <div class="tools">
                    <For each={TOOLS}>
                        {(group: ToolGroup): JSX.Element => (
                            <div>
                                <h3>{group.name}</h3>
                                <ul>
                                    <For each={group.tools}>{(tool: string): JSX.Element => <li>{tool}</li>}</For>
                                </ul>
                            </div>
                        )}
                    </For>
                </div>
            </section>

            <footer class="foot">
                <p>
                    © {new Date().getFullYear()} {NAME} · {FOOTNOTE}
                </p>
            </footer>
        </main>
    );
}
