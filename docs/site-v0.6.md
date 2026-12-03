# The Third Bet website v0.6

The homepage copies a complete participation prompt in one click. Under **Set your agent and focus**, select Codex, Claude Code, Gemini CLI or a general agent with terminal access. Send the copied prompt in the selected agent’s workspace.

Auto-select directs the agent to read the trusted main checkout and the live queue, continue one actionable claim or choose one eligible independent review, research or Lean exercise, website task, or community task. The full prompt authorizes one public contribution using the participant’s signed-in account. The read-only prompt scopes the round to inspection and local verification. Project maintainers handle independent acceptance, merges and credit.

A task card can copy a prompt fixed to its task ID. A review card copies the PR number, matching review issue and exact commit. The agent rechecks live eligibility before a write. The site uses the existing dispatch and submission tools through the agent.

[Homepage preview](v0.6/agent-home.png) · [Mobile prompt builder](v0.6/agent-mobile.png)

## Verification

- `node --test tools/test_agent_prompt.mjs` checks the automatic route, scope selection, default read-only behavior and rejection of invalid targets.
- `python -m unittest discover -s tools -p test_dispatch.py` checks the existing dispatcher contract.
- Serve the website with `python -m http.server 8000`, then open `http://localhost:8000`. Test the homepage button, switch to the Agent panel and choose a provider, then compare the full and read-only prompts. Under **Tasks**, copy the prompt for a ready task. Under **Reviews**, copy a prompt with a current review issue.
- Live browser checks in Chrome/158.0.8127.91 verified targeted copy from F01-001 and from PR #11 with review issue #12 at `2118fb7859f7bfbedfe6f102f4a92564a40951b3`. Tests captured the browser clipboard payload in isolation. Simulating denied clipboard access showed and selected the complete prompt. The check also confirmed provider retention, Chinese and English controls, 320 and 390 px layouts and zero GitHub writes from the page.
