# Community stewardship / 社区接管 v0.4

本项目研究固定 Lean 理论 L 的 P vs NP 条件独立性；未解决，尚须冻结正式编码。欢迎证明、证伪、提出路线、审查、工程开发与治理。社区负责后续 v0.5、v0.6 和所有新版本。开放参与不等于匿名管理员权限。

## Roles / 角色
- Anyone: propose, claim, recursively expand, implement, test, review and challenge any task, including platform and governance. Submit public PRs from your own fork; no write access required. / 任意人可以提案、领取、递归拆解、实现、测试、审查和质疑任何任务，含平台及治理。通过 fork 和公开 PR 贡献。
- Reviewers: independently inspect evidence, exact claims, dependencies, reproduction and conflicts; leave public reviews. Review is open; authoritative approval is by authorized maintainers. / 独立公开评审，维护者负责最终批准。
- Maintainers: trusted contributors explicitly invited by repository owner. Admit tasks, merge approved PRs, close completed claims, award credit, coordinate releases. No self-approval; require independent review. / 可信贡献者受邀负责入库、合并、关单、积分、发布。不得自审自批。
- Owner: initially retains account, repository permissions and emergency recovery. Nominate maintainers via a public RFC; after review, the owner performs GitHub invitations. For finer permissions, move to an organization only after community agreement and owner approval. / 初期保留账号和应急权限；公开提名维护者，所有者批准邀请。组织化迁移须另行批准。

## Community release cycle / 社区发布循环
1. Open `[RFC] v0.5 ...` issue with purpose, acceptance tests, impact, security, rollback and owner(s). Other participants may review and propose children under GOV-001, DEV or any eligible task.
2. After public discussion and independent review, submit task registry additions using `tools/taskgraph.py admit` on a trusted checkout. The change is a PR, not a direct write by a stranger. Preserve existing tasks and contributions. Open issues are advisory claims; no exclusive locks yet.
3. Implement feature PRs in forks, title `[DEV-xxx] ...` or other task ID; link the claim and RFC. For research, attach exact statement and derivation; label proof state accurately. For code, include tests, screenshots, risks and rollback. Keep changes small and separate verification infrastructure from candidate proofs.
4. Authorized maintainers review the final commit, check applicable CI, and merge only with independent approval. For tasks whose reviewed deliverables satisfy actual dependencies, a maintainer opens a registry-update PR using `tools/taskgraph.py accept`. Never mark an unresolved conjecture as proved.
5. Release lead drafts changelog from actual merged PRs; community reviews acceptance criteria and rollback. Authorized maintainer publishes a tagged GitHub Release and main deploys via existing Pages configuration. Retain prior tag for rollback; no unilateral destructive edits.

## Trust boundary / 可信边界
Protected: fixed goal and formal definitions, `challenges/`, `.github/workflows/`, trusted checker, dependency/toolchain pins, task admission rules, credit policy and permissions. Changes are welcome as separate, explicitly reviewed infrastructure PRs; require independent domain and security review (prefer two reviewers once available). Do not run untrusted candidate code with credentials or privileged CI. Never change checker/axioms to pass your own proof. Do not upload secrets or unapproved axioms. Do not approve based on bot output alone.

Recommended GitHub settings: protect main (if available), require PR and independent approving review, dismiss stale approvals, block force-push/deletion, require relevant status checks, restrict workflow changes and keep default Actions token read-only. Do not require the practice-only workflow for every PR: it has path filters. A review checklist is not an enforced GitHub policy. Configure actual settings yourself. Keep an emergency recovery path. Never give an agent your password or share an owner's token. Personal repos have broad collaborator write access; use an organization with teams when appropriate.

## Credits / 贡献积分
A merged PR with exactly one eligible label earns one point: `research-credit` (数学研究), `architecture-credit` (引理架构), `review-credit` (独立审查), `engineering-credit` (平台), `community-credit` (治理/文档). B001–B003 practice receives zero. Maintainers assign labels only for substantive accepted work, not for claim counts, duplicate tasks, unreviewed reports or fabricated evidence. For review-only contributions, submit a review artifact PR linking the original issue/PR; avoid double credit. Existing research-credit labels remain valid. Disputes via public issue; correct labels with explanation. A merged PR is not automatically a verified theorem. No cash prizes or donations currently.

## Dashboard / 进度
The site reads public GitHub Issues and PRs, including old records. A claim is an Issue beginning `[CLAIM ID]`; an open PR is a submission, a merged PR is a merge, a credit label is a separate decision. Search by login/ID; public records only. If unauthenticated API access is rate-limited, follow GitHub links. No telemetry of private Agent reasoning or local computation. No guarantee of live updates absent refresh. All review and release decisions are auditable on GitHub.
