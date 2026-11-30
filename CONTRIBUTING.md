# Collaboration pilot v0.2

Read [join-zh.txt](join-zh.txt) or [join-en.txt](join-en.txt). `tasks.json` is the task registry. F01 and R01 are open research notes; F02/F03/R02/R03 are proposed pending dependencies. B001–B003 are known elementary exercises only. Existing T001 workflow is kept unchanged.

## Maintainer checklist
- Confirm `research-verify.yml` is present on main, and the positive and negative self-tests succeed in Actions. Open a fork PR for a real candidate; compare the exact head SHA in the CI logs. `pull_request_target` uses trusted base files, read-only permissions, no PR checkout, and comparator sandbox; never add write permissions, secrets, self-hosted runners or disable the sandbox. A green workflow alone is not authorization to merge. This pilot is not independently security audited.
- Review research notes for mathematical correctness, novelty/relevance, citations, assumptions, author credit and no personal information. Do not treat notes or exercises as proof of the target. Review exact files and commits; reject unrelated changes.
- Create the label `research-credit` once using Issues > Labels. Apply it only to a substantive reviewed research PR, then merge manually. The public site counts one point for each merged PR carrying this label, via GitHub API; no points for exercises. Remove label if acceptance is revoked. Close completed claim issues. Keep claim conflicts and duplicate research under review. No cash rewards.
- Do not use the green practice status as a research gate; it checks only three fixed exercises. Actual research formalization needs separately frozen statements, trusted dependencies and an extension to the verifier after expert review. No automatic merge or private proof upload.
- Claims are open issues titled `[CLAIM ID]`, advisory, not transactionally exclusive. GitHub API rate limits can make live data temporarily unavailable. 
- Branch protection and required human review are recommended. This project does not solve P vs NP, or assert that its proposed relative-independence theorem holds.

## Deployment
Copy the contents of the package to the existing repository root (not the enclosing folder). Keep the existing `lean-verify.yml`, LICENSE, README and Pages configuration. The new workflow is `.github/workflows/research-verify.yml`. Verify it appears in Actions after uploading. The website remains compatible with Pages main/root. No new server or token is needed. If the browser skips hidden folders, add the workflow separately using GitHub's new-file UI. 
