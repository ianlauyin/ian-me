# Spec

A spec file holds only the key design decisions, the behaviour, and the requirements. Read the code for the implementation details. When you change the code or the design, update the spec in the same change.

Put a rule in one file only. When a rule applies to more than one feature, put it in the shared file and refer to that file.

## Site

| File | Scope |
|---|---|
| `spec/agent-log.md` | The agent log in the hero card: `AGENT_LOG` and the demo steps |
| `spec/favicon.md` | The tab icon |
| `spec/page.md` | The profile page: the tone, the harness engineer content, and the project cards |
| `spec/static-site.md` | The static build to `dist`, and how a static web server serves it |
