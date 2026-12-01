# 递归引理众包 / Recursive research expansion v0.3

目标：研究固定 Lean 理论 L 中的条件独立性。不是已知可分解的证明。六个根节点 F01–F03 / R01–R03，60 个首批子任务均为待完成的研究义务，B001–B003 为零积分练习。不要把一份研究计划当作已证引理。

## Participant / 参与者

- `git pull` 更新任务库。`python tools/thirdbet.py list --open --limit 50`；`list --parent F02 --limit 50`；`python tools/taskgraph.py children F02-003`。
- `python tools/thirdbet.py claim F01-001` 登记 open 任务（非排他）。研究报告用 `submit ID report.md`。练习才用 `.lean`。不改变目标声明，不擅自添加公理。
- 对任何未退休的研究节点可提出下一层任务，即使其证明依赖尚未解决。先读现有子节点和相关 Issues/PR，避免重复。
- 复制 `proposal-example.json` 并替换字段；每批 1–30 个直接子节点，ID 必须为父 ID 加 `-` 和 3–24 个字母数字字符，总长最多 160。`parent` 只是所属研究方向，`dependencies` 才是真正的前置交付依赖，不能循环。每个任务要有精确目标、适用前提、明确可审核的交付物，并解释其对父节点的价值。
- 允许的角色：definition, lemma-proposal, proof-plan, reduction, literature, review, counterexample, decompose, integration。对已知定理给出引用、版本或准确声明。对猜想标明 conjectural；对假设给出来源。拆分任务应说明子结论如何组合推出父目标（或为什么只能作为探索路线）。
- `python tools/taskgraph.py preview F01-001 proposal.json` 结构验证；`python tools/thirdbet.py propose F01-001 proposal.json` 在用户授权后创建公开 PR。此 PR 不是任务注册本身；维护者审查后才登记。提交的文件最大 2 MiB。
- 研究报告可附 Lean 代码文本及运行日志，但本版本研究代码并不自动核验；不得标成 kernel-verified。真正证明任务须先冻结目标声明、版本、可信依赖并另行接入 comparator。原有练习核验不变。

## Maintainer / 维护者

1. 审查 PR 文件内容（不要执行外部贡献者的脚本）：精确数学主张、非循环归约、依赖、与父节点的关系、重复项、出处和署名。反例与失败路线允许纳入。仅数学上有意义的节点入库。
2. 合并已审查的单一 proposal JSON PR（不接受夹带的工作流或工具修改）。在可信本地 checkout 更新 main，用 `python tools/taskgraph.py admit PARENT proposals/PARENT/FILE.json --confirm-reviewed` 将审查后任务登记。先检查 `git diff`，执行 `python tools/taskgraph.py validate`，提交 `tasks.json` 并推送。可连续登记多批后一次提交；处理冲突时重新拉取并审查。未满足依赖的任务标记 proposed；满足的子任务自动变 open。审查未通过的提案不登记。
3. 对某任务完成后的具体交付物执行数学审查，确认它足以满足后续节点的依赖（仅完成报告不一定足够）。如果只发现障碍，修改路线/依赖，不要错误解锁。审核后在可信 checkout 执行 `python tools/taskgraph.py accept ID --confirm-reviewed`，审查 diff 后提交。accepted 表示交付物已审查，不代表证明目标成立；需在报告中注明 proof status。原有主路线的状态需另行审查，不自动提升。
4. 为有价值的、合并的研究 PR 使用既有 research-credit 标签，每 PR 一分；练习、垃圾拆分和重复提案不计分。每批提案最多 30 条；不以条数发积分。关闭完成或放弃的领取 Issue。
5. 分工扩张：首批目标 60 个子任务→数百→千级→万级，按数学质量逐步放开。不要预先生成十万无关引理。DAG 验证使用线性拓扑排序；目前 JSON 整体加载、浏览器分页，GitHub Issues 查询及 API 限额和人工审核是瓶颈。万级以上建议分片注册表、专用数据库、审核团队与排他领取服务。没有私人提交或自动合并。现有 CLI claims 最多列出 1000 个公开 Issue，不保证全量。

## Sources / 阅读入口
- Aaronson (2003), https://scottaaronson.com/papers/indep.pdf
- Oliveira (2025), https://arxiv.org/abs/2504.04416
- Ben-David & Halevi (1992), On the Independence of P versus NP（查原始技术报告、核对准确假设；不是普通不可证性定理）。
- Lean proof validation: https://lean-lang.org/doc/reference/latest/find/?domain=Verso.Genre.Manual.section&name=validating-proofs

## Deploy / 部署
将本补丁的所有文件按目录结构上传到已有仓库根目录。它不含、不修改 `.github/workflows`、challenges、LICENSE、README 或现有研究成果；同名文件会更新。之后测试 Pages 与 CLI，先用一份真实提案 PR 跑通人工登记流程。请勿认为已有十万任务或完整生产级平台。 

## v0.4 community extension (supersedes v0.3 scope)
All non-retired community nodes DEV, REV, GOV, DOC also support the same recursive proposal and review mechanism. Added roles: engineering, governance, documentation. `community-seeds.json` overlays missing IDs only; existing `tasks.json` entries and status win. A seed node with unfinished dependencies is blocked. `admit`/`accept` materialize the combined registry into `tasks.json` only in a reviewed local change. Use explicit `retired` status rather than deleting a seeded ID. Use GOVERNANCE.md for five credit categories and future releases. The deployment package deliberately excludes tasks.json and existing workflows to preserve live data. No automatically verified research claims or anonymous write access are introduced. See CONTRIBUTING.md for code PRs.
