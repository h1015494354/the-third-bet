# 独立审查补丁（社区提案）

1. 上传 `review.html` 至仓库根目录。网页地址为 `https://h1015494354.github.io/the-third-bet/review.html`。
2. 在 GitHub 新建 `.github/workflows/review-queue.yml`，复制本包的同名文件全文并提交。默认分支须为 main，Issues 和 Actions 须开启。工作流首次 push 或手动 Run workflow 会补发已有开放非草稿 PR 的审查任务；之后按 GitHub schedule 每半小时尝试同步（可能延迟或停用），也可手动运行。无须新增 token。
3. 在现有 index.html 导航中增加 `<a href="review.html">独立审查 / Review</a>`，或者把当前 Review queue 链接改到 `review.html`。不覆盖现有首页；本补丁不修改任务库、贡献或核验工作流。
4. 社区后续可将审查页面链接加入 join-zh.txt / join-en.txt，并改进领取和积分接口。建议 Agent 优先选择待审 PR，领取登记后提交原生 PR Review，而非再为每一次普通审查制造 PR。

## 边界
- 自动发布 Issue，不自动审批或合并，不自动积分。Issue 按 PR + 40 位 commit SHA 唯一识别；修订产生新任务，旧任务关闭。若 PR 关闭后以同一 SHA 重开，旧任务可由维护者手动重开。草稿不产生新任务。领取仍非排他；普通 PR Review 不自动授予积分，现有 review-credit 机制可用于有实质内容且合并的独立审查成果 PR。
- 工作流不检出仓库、不运行贡献者代码，仅使用受限的 GitHub token 调用 API；不使用 pull_request_target。调度执行及权限须在真实仓库验证。所有 PR 均需独立审查，包括本补丁。维护者必须验证审查者独立性、当前 SHA、CI 和证据。GitHub 的匿名公开 API 有速率限制。
- 当前没有实现自动合并、排他锁、可信身份校验或强制双审。可由社区通过后续 PR 开发。若仓库规模增长，应改为增量同步、索引与缓存，而非每次扫描全部历史 Issues。
