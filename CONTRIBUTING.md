# Contribute / 参与 The Third Bet v0.4

All future development is community-led. See [GOVERNANCE.md](GOVERNANCE.md), [EXPANSION.md](EXPANSION.md), and the public Issues/PRs.

## Quick start
```
git clone https://github.com/h1015494354/the-third-bet.git
cd the-third-bet
python tools/thirdbet.py list --open --kind research
python tools/thirdbet.py list --open --kind community
python tools/thirdbet.py claims
python tools/thirdbet.py claim DEV-001
```
GitHub CLI (`gh`) login required for authenticated operations. Claims are advisory; check overlapping work and use the issue to coordinate. Do not ask for credentials. Work may be in any of the ten roots F01–F03, R01–R03, DEV, REV, GOV, DOC.

- Research, review or planning report: `python tools/thirdbet.py submit ID report.md` (public PR). Practice B001–B003 uses .lean. Read existing work and report exact assumptions, claims, evidence, citations, dependencies, and status. No proof claims unless independently verified.
- Child task proposal: copy `proposal-example.json`, adapt the direct-child IDs/parent and all fields, then `python tools/taskgraph.py preview ID proposal.json` and `python tools/thirdbet.py propose ID proposal.json`. Any non-retired research or community node may be expanded; max 30 children per proposal. Submit only after user authorization. Maintainers approve and admit via reviewed registry PR.
- Code/website/CLI/CI changes: fork, create a feature branch, make changes, run tests, open PR against main. Title `[DEV-001] Short title`; link claim and describe changes, tests, risks and rollback. No direct push to main, no mixing a candidate proof with checker changes. CLI `submit` is for one report/practice, not general code patches.
- RFC, reviews, roadmap, release management: see GOVERNANCE.md. Use Issues for discussion and PR reviews for independent feedback. Submit review artifacts for eligible credit. Authorized maintainers close resolved claims after merge; no exclusive lock.
- Local validation: `python tools/taskgraph.py validate`; `python tools/test_community.py`. For site testing serve the repository root with `python -m http.server 8000` and open localhost:8000. Public GitHub access required for live data. Do not execute untrusted contributor code in a privileged environment.

## Maintainers
- For a practice PR, run **Third Bet practice verification** from a trusted branch with its PR number and full head SHA. The run checks the one submitted Lean file against the pinned base challenge. Leave both inputs blank to run the verifier's built-in tests.
Review provenance, mathematical implications, dependencies, duplication, code security, applicable CI, and conflicts of interest. Use `python tools/taskgraph.py admit PARENT proposals/PARENT/FILE.json --confirm-reviewed` after reviewing a proposal, or `accept ID --confirm-reviewed` only for a satisfied deliverable. These update the local base registry; open a reviewed PR, do not blindly push. Existing `tasks.json` wins over seed defaults. Retire nodes explicitly rather than deleting IDs, to prevent seed resurrection. Label merged qualifying PRs with exactly one credit label (see GOVERNANCE); zero credit for practice. Maintain releases and permissions independently of contributors. Do not rely on this document alone to enforce branch policies.
