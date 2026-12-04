export const NAME = "Ian Lau";
export const ROLE = "Agentic engineer · Hong Kong";
export const STATUS = "agents online";

export const TAGLINE = {
    before: "I don't type all the code. I ",
    highlight: "direct the agents",
    after: " that do.",
};

export const INTRO =
    "I'm an agentic engineer. I split a big build into reviewed phases, write the rules and the decisions down, then let AI agents write the code while I steer, review every diff and ship. Rust in the back, SolidJS in the front, and a strict check before anything is done.";

export interface LogLine {
    who: "ian" | "agent" | "done";
    text: string;
}

export const AGENT_LOG: LogLine[] = [
    {who: "ian", text: "Build phase 03: auth."},
    {who: "agent", text: "Reading AGENTS.md, rules/ and catalog/…"},
    {who: "agent", text: "Plan follows the phase. Starting with the session routes."},
    {who: "agent", text: "cargo fmt, cargo test, ian-lint: all green ✓"},
    {who: "ian", text: "Reviewed. Fix the 422 on a missing field, then commit."},
    {who: "done", text: "Committed. Catalog updated. Coffee still warm ☕"},
];

export interface Step {
    title: string;
    text: string;
}

export const LOOP: Step[] = [
    {
        title: "Plan in phases",
        text: "A big build becomes a folder of small plans, one file per phase. Each phase has a behaviour section as the source of truth. I review and accept a phase before any work on it starts.",
    },
    {
        title: "Write the rules down",
        text: "AGENTS.md tells the agent which rule file to read and when: debugging, git, writing, secrets. A catalog of every file keeps the decisions the code does not show, and the agent must stop and ask before it changes one.",
    },
    {
        title: "Let the agent build",
        text: "The agent reads, plans, codes and tests. After each refactor it runs the format, the tests and my own linter, and it fixes every error. The same checks run again in CI on each push.",
    },
    {
        title: "Review with evidence",
        text: "I read every diff. A bug fix needs proof: a log line, a test or a line of code, not a guess. Reports are plain HTML with the cause, the evidence and the fix steps. Git stays simple: rebase only, no force push.",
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
        summary:
            "My shared foundation, with no business logic. Logging, cookie sessions, Cloud Storage, Redis, monitors, an ajax client and my own linter — so every project reuses instead of reinvents.",
    },
    {
        icon: "🧰",
        name: "ian-work-center",
        stack: "Axum · SQLite · SolidJS",
        summary: "My personal toolkit and the template of my way of work. One local app with a TODO board, plus the AGENTS.md, rules and catalog files that every other repo copies.",
    },
    {
        icon: "📜",
        name: "log-server",
        stack: "Axum · PostgreSQL · Cloud Storage",
        summary: "One home for the logs of all my apps. Each backend sends batches of events, host CPU and disk warnings are recorded, and closed quarters move to archives in Cloud Storage.",
    },
];

export interface ToolGroup {
    name: string;
    tools: string[];
}

export const TOOLS: ToolGroup[] = [
    {name: "The crew", tools: ["Devin", "Claude Code", "Cursor", "Build plans", "Rules & catalog"]},
    {name: "The stack", tools: ["Rust", "Axum", "TypeScript", "SolidJS", "React", "Redux", "SQLite", "Postgres", "Redis", "Google Cloud"]},
];

export interface Link {
    label: string;
    href: string;
}

export const LINKS: Link[] = [{label: "GitHub", href: "https://github.com/ianlauyin"}];

export const FOOTNOTE = "Built by one human and a few very patient agents 🤖";
