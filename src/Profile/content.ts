export const NAME = "Ian Lau";
export const ROLE = "Harness engineer · Hong Kong";
export const STATUS = "harness ready";

export const TAGLINE = {
    before: "I build the ",
    highlight: "harness",
    after: " that guides AI agents.",
};

export const INTRO =
    "I give agents rules in AGENTS.md, a spec for each feature, and a plan for each phase. Automated checks catch errors. I review each change and use evidence to decide what to release.";

export interface LogLine {
    who: "ian" | "agent" | "done";
    text: string;
}

export const AGENT_LOG: LogLine[] = [
    {who: "ian", text: "Phase 03 approved: update the log API."},
    {who: "agent", text: "Read AGENTS.md, the phase plan, and spec/api.md."},
    {who: "agent", text: "Updated the code and the API spec."},
    {who: "agent", text: "Format check, tests, and ian-lint passed."},
    {who: "ian", text: "Reviewed the diff and the test results. Commit the change."},
    {who: "done", text: "Pushed the commit. CI checks passed. ✓"},
];

export interface Step {
    title: string;
    text: string;
}

export const LOOP: Step[] = [
    {
        title: "Plan in phases",
        text: "I divide the work into phases. Each phase has a plan that gives the required behaviour. I approve the plan before the agent starts.",
    },
    {
        title: "Give agents clear instructions",
        text: "AGENTS.md gives the rules for the repository. Each feature has a spec that records the requirements and key design decisions.",
    },
    {
        title: "Run automated checks",
        text: "Agents run format checks, tests, and my custom linter, ian-lint. They correct the errors. CI runs the checks again after each push.",
    },
    {
        title: "Review with evidence",
        text: "I read each diff before release. For a bug fix, I ask for evidence from a test, a log, or the code.",
    },
];

export interface Project {
    icon: string;
    name: string;
    stack: string;
    summary: string;
}

export const PROJECTS: Project[] = [
    {
        icon: "🧱",
        name: "ian-framework",
        stack: "Rust · SolidJS",
        summary: "Shared libraries give agents standard ways to add logging, sessions, and storage. My custom linter, ian-lint, checks the code against project rules.",
    },
    {
        icon: "🧰",
        name: "ian-work-center",
        stack: "Axum · SQLite · SolidJS",
        summary: "My workspace for inspecting logs and writing reports. Report templates tell agents how to record the cause, evidence, and fix.",
    },
    {
        icon: "📜",
        name: "log-server",
        stack: "Axum · PostgreSQL · Cloud Storage",
        summary: "Collects logs from my apps. Agents and reviewers use the logs to find the cause of a bug and collect evidence for a fix.",
    },
];

export interface ToolGroup {
    name: string;
    tools: string[];
}

export const TOOLS: ToolGroup[] = [
    {name: "Harness tools", tools: ["AGENTS.md", "Per-feature specs", "Phased plans", "ian-lint", "Tests and CI"]},
    {name: "AI agents", tools: ["Devin", "Claude Code", "Cursor"]},
];

export interface Link {
    label: string;
    href: string;
}

export const LINKS: Link[] = [{label: "GitHub", href: "https://github.com/ianlauyin"}];

export const FOOTNOTE = "I build the harness. Agents help build the software.";
