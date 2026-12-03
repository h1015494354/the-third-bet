import { buildAgentPrompt } from "./agent-prompt.js?v=0.6";

"use strict";

const repository = "h1015494354/the-third-bet";
const github = "https://github.com/" + repository;
const api = "https://api.github.com/repos/" + repository;
const byId = id => document.getElementById(id);

const strings = {
  en: {
    pageTitle: "The Third Bet · Open research in Lean",
    skip: "Skip to content", navigation: "Main navigation", language: "Language",
    tasks: "Tasks", reviews: "Reviews", activity: "Activity", join: "Join",
    heroKicker: "Open mathematics research", heroTitle: "Can Lean settle P\u00a0vs\u00a0NP?",
    heroDeck: "Contribute definitions, proofs, counterexamples and independent reviews to a conjecture about what a fixed Lean theory can prove.",
    findTask: "Find a task",
    agentTitle: "Start with one agent prompt", agentOptions: "Set your agent and focus",
    agentIntro: "Copy a prompt and send it to a coding agent with terminal access. Auto-select uses the live queue to choose and complete one eligible contribution.",
    agentClient: "Agent", agentGeneral: "Any terminal agent", agentFocus: "Focus", agentAuto: "Auto-select",
    agentResearch: "Research and Lean practice", agentWebsite: "Website engineering", agentCommunity: "Community maintenance",
    agentCopyAuto: "Copy auto-agent prompt", agentCopyRun: "Copy full workflow prompt", agentCopyRead: "Copy read-only prompt",
    agentPermission: "Sending the full prompt authorizes one public contribution under your signed-in GitHub account. The read-only prompt authorizes inspection and local checks.",
    agentPreview: "Preview the prompt", agentPrompt: "Agent prompt",
    agentTaskCopy: "Copy task prompt", agentReviewCopy: "Copy review prompt",
    agentCopied: "Prompt copied. Paste it into your agent and send.",
    agentCopyFallback: "The prompt is selected. Copy it and send it to your agent.",
    agentInvalid: "This target could not be pinned. Refresh the live data before trying again.",
    target: "Research target", unsolved: "Unsolved", scopeLink: "Read the scope",
    formula: "Consistency of L implies that neither phi nor its negation is provable in L",
    formulaKey: "φ is P = NP. L is the proposed fixed Lean theory.",
    overview: "Project overview", readyMetric: "Tasks ready to claim", reviewMetric: "Open PRs to review",
    creditMetric: "Awarded contribution points", loadingLive: "Loading public GitHub records…",
    refresh: "Refresh data", synced: "GitHub records updated {time}",
    partialSync: "GitHub data is incomplete. Any previously loaded records are shown. You can also check GitHub directly.",
    taskLibrary: "Task library", taskIntro: "Find a task by ID, topic or role. Check its claims and prerequisites before you begin.",
    taskRegistry: "Task registry", searchTasks: "Search tasks", taskPlaceholder: "Task ID, title or topic",
    taskType: "Type", allTypes: "All types", research: "Research", community: "Community", practice: "Practice",
    status: "Status", allStatuses: "All statuses", ready: "Ready to claim", claimed: "Claimed",
    submitted: "Submitted", proposed: "Proposed", accepted: "Accepted", open: "Open in registry", retired: "Retired",
    loadingTasks: "Loading the task registry…", taskUnavailable: "The task registry could not be loaded. Open the registry on GitHub.",
    seedsUnavailable: "Only the main registry loaded. Community seed tasks may be missing.",
    previous: "Previous", next: "Next", taskPages: "Task pages", activityPages: "Activity pages",
    showing: "{start}–{end} of {total}", noTasks: "No tasks match these filters.",
    taskDetails: "Task details", parentTask: "Parent", prerequisite: "Prerequisites", deliverable: "Deliverable",
    viewClaim: "Claim #{number}", viewPR: "PR #{number}", viewIssue: "Issue #{number}", viewQuestion: "Fixed Lean statement",
    copyClaim: "Copy claim command", copyCommand: "Copy command", copied: "Command copied.",
    reviewLibrary: "Independent review",
    reviewIntro: "Start with submissions that other tasks depend on. Review the exact commit and record your own findings.",
    reviewGuide: "Review guide", searchReviews: "Search pull requests", reviewPlaceholder: "PR number, title or author",
    excludeAuthor: "Hide submissions by this GitHub user", userPlaceholder: "GitHub username",
    noReviews: "No open PRs match these filters.", reviewUnavailable: "The open PR list could not be loaded.",
    dependencyFor: "Dependency for {tasks}", reviewIssue: "Open review task", openPR: "View pull request",
    noReviewIssue: "Review task pending. You can review the PR directly.", reviewCommit: "Open commit {sha}",
    activityTitle: "Activity & credit", activityIntro: "Follow public claims, submissions and awarded contributions from GitHub.",
    creditRules: "Credit rules", searchActivity: "Search activity", activityPlaceholder: "Task ID, issue or contributor",
    eventType: "Event", allEvents: "All events", claims: "Claims", merged: "Merged", discussion: "Discussion",
    closed: "Closed", noActivity: "No public records match these filters.", activityUnavailable: "GitHub activity could not be loaded.",
    credits: "Contribution credit", creditIntro: "A merged PR with one eligible credit label earns one point. Practice tasks earn zero points.",
    noCredit: "No credit has been awarded.", creditCategory: "Credit category", allCredits: "All categories",
    "research-credit": "Research", "architecture-credit": "Architecture", "review-credit": "Independent review",
    "engineering-credit": "Engineering", "community-credit": "Community",
    joinTitle: "How to participate", joinIntro: "Use your own GitHub account and follow the project’s contribution and review rules.",
    contributionGuide: "Contribution guide", chooseTitle: "Choose a task",
    chooseText: "Check the live queue for open research, community and practice tasks before claiming one.",
    submitTitle: "Submit work others can reproduce", submitText: "Include the exact statement, dependencies, evidence and verification steps in your pull request.",
    peerTitle: "Review independently", peerText: "Help review contributions you did not author. Use the current revision and record specific findings.",
    protocols: "Participation protocols", governance: "Governance"
  },
  zh: {
    pageTitle: "第三种赌注 · Lean 开放研究",
    skip: "跳到正文", navigation: "主导航", language: "语言",
    tasks: "任务库", reviews: "独立审查", activity: "贡献动态", join: "参与项目",
    heroKicker: "开放数学研究", heroTitle: "Lean 能解决 P\u00a0vs\u00a0NP 吗？",
    heroDeck: "共同研究固定 Lean 理论的证明能力。你可以贡献定义、证明、反例，或独立复核已有成果。",
    findTask: "寻找任务", target: "研究目标", unsolved: "尚未解决", scopeLink: "了解研究范围",
    agentTitle: "一键把任务交给 Agent", agentOptions: "选择 Agent 与任务方向",
    agentIntro: "把指令复制到能用终端的 Agent 并发送。自动模式会读取实时任务池，自选一项可推进的工作并完成全流程。",
    agentClient: "目标 Agent", agentGeneral: "通用终端 Agent", agentFocus: "任务方向", agentAuto: "自动判断",
    agentResearch: "研究与 Lean 练习", agentWebsite: "网页工程", agentCommunity: "社区维护",
    agentCopyAuto: "复制 Agent 自动指令", agentCopyRun: "复制全流程指令", agentCopyRead: "复制只读指令",
    agentPermission: "发送全流程指令即授权用已登录的 GitHub 账号完成一项公开贡献。只读指令用于查看任务和本地复核。",
    agentPreview: "预览指令", agentPrompt: "Agent 指令",
    agentTaskCopy: "复制任务指令", agentReviewCopy: "复制审查指令",
    agentCopied: "指令已复制，粘贴到 Agent 并发送即可。",
    agentCopyFallback: "已选中指令，请复制后发送给 Agent。",
    agentInvalid: "无法定位任务的固定版本，请刷新实时数据后重试。",
    formula: "L 的一致性蕴含 φ 及其否定均无法在 L 中证明",
    formulaKey: "φ 表示 P = NP，L 是拟固定的 Lean 理论。",
    overview: "项目概览", readyMetric: "可领取任务", reviewMetric: "可审查的开放 PR", creditMetric: "已授予贡献积分",
    loadingLive: "正在读取 GitHub 公开记录…", refresh: "刷新数据", synced: "GitHub 数据更新于 {time}",
    partialSync: "GitHub 数据读取不完整。页面保留了已加载的记录，也可直接到 GitHub 查看。",
    taskLibrary: "任务库", taskIntro: "按编号、主题或分工搜索，开始前查看领取记录和前置任务。",
    taskRegistry: "任务登记表", searchTasks: "搜索任务", taskPlaceholder: "任务编号、标题或主题",
    taskType: "类型", allTypes: "全部类型", research: "研究", community: "社区", practice: "练习",
    status: "状态", allStatuses: "全部状态", ready: "可领取", claimed: "已领取",
    submitted: "已提交", proposed: "待议", accepted: "已验收", open: "任务库已开放", retired: "已退役",
    loadingTasks: "正在读取任务登记表…", taskUnavailable: "无法读取任务登记表，请到 GitHub 查看。",
    seedsUnavailable: "仅已加载主登记表，部分社区任务可能暂不可见。",
    previous: "上一页", next: "下一页", taskPages: "任务分页", activityPages: "动态分页",
    showing: "第 {start}–{end} 项，共 {total} 项", noTasks: "没有符合筛选条件的任务。",
    taskDetails: "任务详情", parentTask: "所属任务", prerequisite: "前置任务", deliverable: "交付物",
    viewClaim: "领取 #{number}", viewPR: "PR #{number}", viewIssue: "议题 #{number}", viewQuestion: "固定 Lean 题目",
    copyClaim: "复制领取命令", copyCommand: "复制命令", copied: "命令已复制。",
    reviewLibrary: "独立审查",
    reviewIntro: "优先审查后续任务依赖的提交。按固定提交版本复核并记录自己的结论。",
    reviewGuide: "审查指南", searchReviews: "搜索开放 PR", reviewPlaceholder: "PR 编号、标题或提交者",
    excludeAuthor: "隐藏该 GitHub 用户的提交", userPlaceholder: "GitHub 用户名",
    noReviews: "没有符合筛选条件的开放 PR。", reviewUnavailable: "无法读取开放 PR 列表。",
    dependencyFor: "{tasks} 的前置成果", reviewIssue: "打开审查任务", openPR: "查看 PR",
    noReviewIssue: "审查议题待创建，可直接打开 PR。", reviewCommit: "查看提交 {sha}",
    activityTitle: "贡献动态与积分", activityIntro: "查看 GitHub 上的公开领取、提交与获分记录。",
    creditRules: "积分规则", searchActivity: "搜索动态", activityPlaceholder: "任务编号、议题或参与者",
    eventType: "记录类型", allEvents: "全部记录", claims: "领取", merged: "已合并", discussion: "讨论",
    closed: "已关闭", noActivity: "没有符合筛选条件的公开记录。", activityUnavailable: "无法读取 GitHub 贡献动态。",
    credits: "贡献积分", creditIntro: "已合并且恰有一个有效计分标签的 PR 计一分。练习计零分。",
    noCredit: "暂无获分记录。", creditCategory: "积分类型", allCredits: "全部类型",
    "research-credit": "研究", "architecture-credit": "引理架构", "review-credit": "独立审查",
    "engineering-credit": "工程", "community-credit": "社区",
    joinTitle: "如何参与", joinIntro: "使用自己的 GitHub 账号，按项目规则登记任务、提交成果或参与审查。",
    contributionGuide: "贡献指南", chooseTitle: "选择任务",
    chooseText: "领取前先查看实时任务池，找到开放的研究、社区或练习任务。",
    submitTitle: "提交可复核的成果", submitText: "在 PR 中写明准确命题、依赖、证据和复现步骤。",
    peerTitle: "独立复核", peerText: "审查他人的成果，锁定当前提交版本，并记录具体发现。",
    protocols: "参与协议", governance: "项目治理"
  }
};

const creditLabels = ["research-credit", "architecture-credit", "review-credit", "engineering-credit", "community-credit"];
const reviewPattern = /^\[REVIEW PR #(\d+)\] ([0-9a-f]{40})$/;
const claimPattern = /^\[CLAIM ([A-Z0-9-]+)\]/;
const contributionPattern = /^\[([A-Z0-9-]+)\]/;
const routes = {
  tasks: "tasks", practice: "tasks", reviews: "reviews", review: "reviews",
  activity: "activity", ledger: "activity", "rank-live": "activity",
  join: "join", agent: "join", rules: "join", community: "join"
};

function preferredLanguage() {
  const requested = new URLSearchParams(location.search).get("lang");
  if (requested === "en" || requested === "zh") return requested;
  try {
    const saved = localStorage.getItem("third-bet-language");
    if (saved === "en" || saved === "zh") return saved;
  } catch {
    // The site also works when local storage is disabled.
  }
  return navigator.language.startsWith("zh") ? "zh" : "en";
}

let language = preferredLanguage();
let tasks = new Map();
let registry = "loading";
let issues = null;
let pulls = null;
let successfulSync = null;
let syncing = true;
let liveState = "loading";
let taskPage = 0;
let activityPage = 0;
let focusedTask = new URLSearchParams(location.search).get("task") || "";
let creditCategory = "all";
let noticeTimeout;
let agentPreview = { access: "submit", target: null, auto: false };

function tr(key, values = {}) {
  const label = strings[language][key] ?? strings.en[key] ?? key;
  return label.replace(/\{(\w+)\}/g, (placeholder, name) => values[name] ?? placeholder);
}

function localText(task, field) {
  return task[field + "_" + language] || task[field + "_en"] || task[field + "_zh"] || "";
}

function el(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}

function link(label, href, className) {
  const node = el("a", className, label);
  node.href = href;
  return node;
}

function taskLink(id, label = id) {
  const node = link(label, "?task=" + encodeURIComponent(id) + "#tasks");
  node.dataset.taskLink = id;
  return node;
}

function copyButton(command, key = "copyCommand") {
  const button = el("button", "button button-small", tr(key));
  button.type = "button";
  button.dataset.copy = command;
  return button;
}

function empty(key) {
  return el("p", "empty", tr(key));
}

function taskIdFor(pr) {
  if (pr.title.endsWith("] Task proposal")) return "";
  return contributionPattern.exec(pr.title)?.[1] || "";
}

function taskRecords() {
  const claimed = new Map();
  const submissions = new Map();
  for (const issue of issues || []) {
    const id = !issue.pull_request && issue.state === "open" && claimPattern.exec(issue.title)?.[1];
    if (id) {
      if (!claimed.has(id)) claimed.set(id, []);
      claimed.get(id).push(issue);
    }
  }
  for (const pr of pulls || []) {
    const id = taskIdFor(pr);
    if (id && !submissions.has(id)) submissions.set(id, pr);
  }
  return { claimed, submissions };
}

function taskStatus(task, { claimed, submissions }) {
  if (task.status !== "open") return task.status;
  if (submissions.has(task.id)) return "submitted";
  if (claimed.has(task.id)) return "claimed";
  return liveState === "synced" ? "ready" : "open";
}

function matches(query, parts) {
  return parts.join(" ").toLowerCase().includes(query.trim().toLowerCase());
}

function bounds(length, page, pageSize, counter, previous, next) {
  const endPage = Math.max(0, Math.ceil(length / pageSize) - 1);
  const safePage = Math.min(Math.max(0, page), endPage);
  const start = safePage * pageSize;
  const end = Math.min(start + pageSize, length);
  byId(counter).textContent = length ? tr("showing", { start: start + 1, end, total: length }) : "";
  byId(previous).disabled = safePage === 0;
  byId(next).disabled = safePage >= endPage;
  return { safePage, start, end };
}

function taskCard(task, status, records) {
  const { id } = task;
  const card = el("article", "task-card");
  card.dataset.task = id;
  card.dataset.status = status;
  const meta = el("div", "card-top");
  meta.append(el("code", "task-id", id), el("span", "badge badge-" + status, tr(status)));
  card.append(meta, el("h3", "", localText(task, "title")), el("p", "", localText(task, "description")));

  const details = el("details");
  details.append(el("summary", "", tr("taskDetails")));
  const description = el("dl");
  if (task.parent) {
    const value = el("dd");
    value.append(taskLink(task.parent));
    description.append(el("dt", "", tr("parentTask")), value);
  }
  if (task.dependencies?.length) {
    const value = el("dd");
    for (const id of task.dependencies) {
      if (value.childNodes.length) value.append(document.createTextNode(" · "));
      value.append(taskLink(id));
    }
    description.append(el("dt", "", tr("prerequisite")), value);
  }
  const deliverable = localText(task, "deliverable");
  if (deliverable && deliverable !== localText(task, "description")) {
    description.append(el("dt", "", tr("deliverable")), el("dd", "", deliverable));
  }
  if (description.childNodes.length) details.append(description);

  const actions = el("div", "card-actions");
  const submission = records.submissions.get(id);
  if (submission) actions.append(link(tr("viewPR", { number: submission.number }), github + "/pull/" + submission.number, "text-link"));
  for (const claim of records.claimed.get(id) || []) {
    actions.append(link(tr("viewClaim", { number: claim.number }), github + "/issues/" + claim.number, "text-link"));
  }
  if (task.kind === "practice") {
    actions.append(link(tr("viewQuestion"), github + "/blob/main/challenges/" + encodeURIComponent(id) + ".lean", "text-link"));
  }
  if (status === "ready" || status === "open") {
    actions.append(agentButton("agentTaskCopy", { agentKind: "task", agentId: id }));
    actions.append(copyButton("python tools/thirdbet.py claim " + id, "copyClaim"));
  }
  if (actions.childNodes.length) details.append(actions);
  if (details.childNodes.length > 1) card.append(details);
  return card;
}

function renderTasks() {
  const grid = byId("task-grid");
  grid.replaceChildren();
  const records = taskRecords();
  const query = byId("task-query").value;
  const kind = byId("task-kind").value;
  const filter = byId("task-state").value;
  const order = ["ready", "open", "claimed", "submitted", "proposed", "accepted", "retired"];
  const kindOrder = ["research", "community", "practice"];
  const entries = [...tasks.values()].map(task => ({ task, status: taskStatus(task, records) }));
  byId("ready-count").textContent = liveState === "synced" && registry !== "loading" && registry !== "missing"
    ? String(entries.filter(item => item.status === "ready").length) : "—";
  const rows = entries.filter(({ task, status }) =>
    (kind === "all" || task.kind === kind) &&
    (filter === "all" || filter === status) &&
    (focusedTask ? focusedTask === task.id : matches(query, [
      task.id, task.parent, task.role, task.category, task.title_zh, task.title_en,
      task.description_zh, task.description_en
    ]))
  ).sort((a, b) =>
    order.indexOf(a.status) - order.indexOf(b.status) ||
    kindOrder.indexOf(a.task.kind) - kindOrder.indexOf(b.task.kind) ||
    a.task.id.localeCompare(b.task.id)
  );
  const page = bounds(rows.length, taskPage, 9, "task-result", "task-prev", "task-next");
  taskPage = page.safePage;
  if (registry === "loading") {
    byId("task-result").textContent = tr("loadingTasks");
  } else if (registry === "missing") {
    grid.append(empty("taskUnavailable"));
  } else {
    if (registry === "partial") grid.append(empty("seedsUnavailable"));
    if (!rows.length) grid.append(empty("noTasks"));
    for (const { task, status } of rows.slice(page.start, page.end)) grid.append(taskCard(task, status, records));
  }
}

function currentReviewIssues() {
  const result = new Map();
  for (const issue of issues || []) {
    if (issue.state !== "open" || issue.pull_request || issue.user?.login !== "github-actions[bot]") continue;
    const match = reviewPattern.exec(issue.title);
    if (match) result.set(match[1] + ":" + match[2], issue);
  }
  return result;
}

function reviewRows() {
  const needed = new Map();
  for (const task of tasks.values()) {
    if (task.status !== "proposed") continue;
    const waiting = (task.dependencies || []).filter(id => tasks.get(id)?.status !== "accepted");
    if (waiting.length !== 1) continue;
    if (!needed.has(waiting[0])) needed.set(waiting[0], []);
    needed.get(waiting[0]).push(task.id);
  }
  const reviewIssues = currentReviewIssues();
  return (pulls || []).map(pr => ({
    pr, taskDependencies: needed.get(taskIdFor(pr)) || [],
    issue: reviewIssues.get(pr.number + ":" + pr.head?.sha)
  })).sort((a, b) => b.taskDependencies.length - a.taskDependencies.length || a.pr.number - b.pr.number);
}

function renderReviews() {
  const list = byId("review-list");
  list.replaceChildren();
  const rows = reviewRows();
  byId("review-count").textContent = pulls === null ? "—" : String(rows.length);
  const query = byId("review-query").value;
  const author = byId("review-author").value.trim().toLowerCase().replace(/^@/, "");
  const filtered = rows.filter(({ pr }) =>
    (!author || author !== pr.user?.login?.toLowerCase()) &&
    matches(query, [pr.number, pr.title, pr.user?.login])
  );
  byId("review-result").textContent = filtered.length ? tr("showing", { start: 1, end: filtered.length, total: filtered.length }) : "";
  if (pulls === null) {
    list.append(empty(syncing ? "loadingLive" : "reviewUnavailable"));
    return;
  }
  if (!filtered.length) list.append(empty("noReviews"));
  for (const { pr, taskDependencies, issue } of filtered) {
    const card = el("article", "review-card");
    card.dataset.pr = pr.number;
    const body = el("div");
    const heading = el("h3");
    heading.append(link("#" + pr.number + " " + pr.title, github + "/pull/" + pr.number));
    const meta = el("p", "review-meta");
    if (pr.user?.login) meta.append(el("span", "", "@" + pr.user.login));
    if (/^[0-9a-f]{40}$/.test(pr.head?.sha || "")) {
      const commit = link(pr.head.sha.slice(0, 12), github + "/commit/" + pr.head.sha, "revision");
      commit.setAttribute("aria-label", tr("reviewCommit", { sha: pr.head.sha }));
      meta.append(commit);
    }
    body.append(heading, meta);
    if (taskDependencies.length) {
      const priority = el("span", "dependency-priority", tr("dependencyFor", { tasks: taskDependencies.join(", ") }));
      body.append(priority);
    }
    if (issues !== null && !issue) body.append(el("span", "issue-missing", tr("noReviewIssue")));
    const actions = el("div", "card-actions");
    if (issue) {
      actions.append(link(tr("reviewIssue") + " ↗", github + "/issues/" + issue.number, "button button-primary"));
      actions.append(agentButton("agentReviewCopy", {
        agentKind: "review", agentIssue: issue.number, agentPr: pr.number, agentSha: pr.head.sha
      }));
    }
    actions.append(link(tr("openPR"), github + "/pull/" + pr.number, "button"));
    card.append(body, actions);
    list.append(card);
  }
}

function activityType(record) {
  if (record.pull_request) {
    if (record.pull_request.merged_at) return "merged";
    return record.state === "open" ? "submitted" : "closed";
  }
  if (record.state !== "open") return "closed";
  return claimPattern.test(record.title) ? "claim" : "discussion";
}

function creditFor(record) {
  if (!record.pull_request?.merged_at || /^\[B00[123]\]/i.test(record.title)) return "";
  const labels = (record.labels || []).map(label => label.name || label).filter(label => creditLabels.includes(label));
  return labels.length === 1 ? labels[0] : "";
}

function localDate(value) {
  return new Intl.DateTimeFormat(language === "zh" ? "zh-CN" : "en", {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
  }).format(new Date(value));
}

function renderCredits() {
  const board = byId("credit-board");
  board.replaceChildren();
  const awarded = (issues || []).filter(record => creditFor(record) && record.user?.login);
  byId("credit-count").textContent = issues === null ? "—" : String(awarded.length);
  if (!awarded.length) {
    board.append(el("p", "result-count", tr(issues === null ? (syncing ? "loadingLive" : "activityUnavailable") : "noCredit")));
    return;
  }
  const categoryField = el("label", "field result-count", tr("creditCategory"));
  const select = el("select");
  for (const key of ["all", ...creditLabels]) {
    const option = el("option", "", tr(key === "all" ? "allCredits" : key));
    option.value = key;
    option.selected = key === creditCategory;
    select.append(option);
  }
  select.addEventListener("change", () => {
    creditCategory = select.value;
    renderCredits();
    board.querySelector("select").focus();
  });
  categoryField.append(select);
  board.append(categoryField);
  const totals = new Map();
  for (const record of awarded) {
    if (creditCategory !== "all" && creditFor(record) !== creditCategory) continue;
    const person = record.user.login;
    totals.set(person, (totals.get(person) || 0) + 1);
  }
  if (!totals.size) board.append(el("p", "result-count", tr("noCredit")));
  const list = el("ul");
  for (const [person, count] of [...totals].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))) {
    const item = el("li");
    item.append(link(person, "https://github.com/" + encodeURIComponent(person)), el("strong", "", count));
    list.append(item);
  }
  if (list.childNodes.length) board.append(list);
}

function renderActivity() {
  const list = byId("activity-list");
  list.replaceChildren();
  const filter = byId("activity-type").value;
  const query = byId("activity-query").value;
  const rows = (issues || []).filter(record =>
    (filter === "all" || activityType(record) === filter) &&
    matches(query, [record.number, record.title, record.user?.login])
  );
  const page = bounds(rows.length, activityPage, 12, "activity-result", "activity-prev", "activity-next");
  activityPage = page.safePage;
  if (issues === null) {
    list.append(empty(syncing ? "loadingLive" : "activityUnavailable"));
    return;
  }
  if (!rows.length) list.append(empty("noActivity"));
  for (const record of rows.slice(page.start, page.end)) {
    const item = el("article", "activity-item");
    const destination = record.pull_request ? "/pull/" : "/issues/";
    item.append(link("#" + record.number + " " + record.title, github + destination + record.number));
    const meta = el("div", "activity-meta");
    const type = activityType(record);
    meta.append(el("span", "badge", tr(type === "claim" ? "claims" : type)));
    if (record.user?.login) meta.append(el("span", "", "@" + record.user.login));
    if (record.updated_at) {
      const time = el("time", "", localDate(record.updated_at));
      time.dateTime = record.updated_at;
      meta.append(time);
    }
    item.append(meta);
    list.append(item);
  }
}

function renderLiveStatus() {
  byId("refresh").disabled = syncing;
  byId("live-status").textContent = syncing ? tr("loadingLive") :
    liveState === "synced" ? tr("synced", { time: localDate(successfulSync) }) : tr("partialSync");
}

function render() {
  renderTasks();
  renderReviews();
  renderActivity();
  renderCredits();
  renderLiveStatus();
}

function applyLanguage() {
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.title = tr("pageTitle");
  for (const node of document.querySelectorAll("[data-t]")) node.textContent = tr(node.dataset.t);
  for (const node of document.querySelectorAll("[data-label]")) node.setAttribute("aria-label", tr(node.dataset.label));
  for (const node of document.querySelectorAll("[data-placeholder]")) node.placeholder = tr(node.dataset.placeholder);
  for (const button of document.querySelectorAll("[data-lang]")) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  }
  renderAgentPreview();
  render();
}

function selectPanel(scroll) {
  const id = location.hash.slice(1);
  const active = Object.hasOwn(routes, id) ? routes[id] : "tasks";
  if (id === "practice") {
    byId("task-kind").value = "practice";
    taskPage = 0;
    renderTasks();
  }
  for (const section of document.querySelectorAll("[data-panel]")) section.hidden = section.dataset.panel !== active;
  for (const anchor of document.querySelectorAll(".main-nav a")) {
    if (anchor.hash === "#" + active) anchor.setAttribute("aria-current", "location");
    else anchor.removeAttribute("aria-current");
  }
  if (scroll && Object.hasOwn(routes, id)) {
    const subsection = id === "agent" ? byId("join") : ["ledger", "rank-live", "rules"].includes(id) ? byId(id) : null;
    (subsection || byId("workspace")).scrollIntoView({ block: "start" });
  }
}

async function readJson(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error("HTTP " + response.status);
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error("Expected a record array");
  return { data, response };
}

async function publicPages(path, signal) {
  let url = api + path;
  const seen = new Set();
  const results = [];
  while (url && !seen.has(url) && new URL(url).origin === new URL(api).origin) {
    seen.add(url);
    const { data, response } = await readJson(url, {
      signal, headers: { Accept: "application/vnd.github+json" }
    });
    results.push(...data);
    url = /<([^>]+)>;\s*rel="next"/.exec(response.headers.get("Link") || "")?.[1];
  }
  if (url) throw new Error("Invalid page link");
  return results;
}

async function loadRegistry() {
  const signal = AbortSignal.timeout(15000);
  const [main, seeds] = await Promise.allSettled([
    readJson("tasks.json", { signal }), readJson("community-seeds.json", { signal })
  ]);
  if (main.status !== "fulfilled") {
    registry = "missing";
  } else {
    for (const task of main.value.data) tasks.set(task.id, task);
    if (seeds.status === "fulfilled") {
      for (const task of seeds.value.data) if (!tasks.has(task.id)) tasks.set(task.id, task);
      registry = "loaded";
    } else {
      registry = "partial";
    }
  }
  render();
}

async function refreshGitHub() {
  syncing = true;
  renderLiveStatus();
  const signal = AbortSignal.timeout(15000);
  const [activity, review] = await Promise.allSettled([
    publicPages("/issues?state=all&sort=updated&direction=desc&per_page=100", signal),
    publicPages("/pulls?state=open&base=main&per_page=100", signal)
  ]);
  if (activity.status === "fulfilled") issues = activity.value;
  if (review.status === "fulfilled") pulls = review.value.filter(pr => !pr.draft);
  liveState = activity.status === "fulfilled" && review.status === "fulfilled" ? "synced" : "partial";
  if (liveState === "synced") successfulSync = Date.now();
  syncing = false;
  render();
}

for (const id of ["task-query", "task-kind", "task-state"]) {
  byId(id).addEventListener(id === "task-query" ? "input" : "change", () => {
    if (id === "task-query") focusedTask = "";
    taskPage = 0;
    renderTasks();
  });
}
for (const id of ["review-query", "review-author"]) byId(id).addEventListener("input", renderReviews);
for (const id of ["activity-query", "activity-type"]) {
  byId(id).addEventListener(id === "activity-query" ? "input" : "change", () => {
    activityPage = 0;
    renderActivity();
  });
}
byId("task-prev").addEventListener("click", () => { taskPage--; renderTasks(); });
byId("task-next").addEventListener("click", () => { taskPage++; renderTasks(); });
byId("activity-prev").addEventListener("click", () => { activityPage--; renderActivity(); });
byId("activity-next").addEventListener("click", () => { activityPage++; renderActivity(); });
byId("refresh").addEventListener("click", refreshGitHub);
const agentClient = byId("agent-client");
try {
  const savedClient = localStorage.getItem("third-bet-agent-client");
  if (Array.from(agentClient.options).some(option => option.value === savedClient)) agentClient.value = savedClient;
} catch { /* Optional preference. */ }
agentClient.addEventListener("change", () => {
  try { localStorage.setItem("third-bet-agent-client", agentClient.value); } catch { /* Optional preference. */ }
  renderAgentPreview();
});
byId("agent-mode").addEventListener("change", () => {
  agentPreview = { ...agentPreview, target: null, auto: false };
  renderAgentPreview();
});

function agentButton(label, target) {
  const button = el("button", "button button-small", tr(label));
  button.type = "button";
  Object.assign(button.dataset, { agentCopy: "submit", ...target });
  return button;
}

function agentPromptFor({ access, target, auto }) {
  const mode = auto || target ? "auto" : byId("agent-mode").value;
  return buildAgentPrompt({ lang: language, client: agentClient.value, mode, access, target });
}

function renderAgentPreview() {
  byId("agent-prompt").value = agentPromptFor(agentPreview);
}

function notice(message) {
  byId("notice").textContent = message;
  clearTimeout(noticeTimeout);
  noticeTimeout = setTimeout(() => { byId("notice").textContent = ""; }, 6500);
}

async function writeClipboard(value) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
}

async function copyAgentPrompt(button) {
  const { agentCopy, agentKind, agentId, agentIssue, agentPr, agentSha } = button.dataset;
  let target = null;
  if (agentKind === "task") target = { kind: "task", id: agentId };
  if (agentKind === "review") target = { kind: "review", issue: agentIssue, pr: agentPr, sha: agentSha };
  const request = { target, auto: agentCopy === "auto", access: agentCopy === "read" ? "read" : "submit" };
  let prompt;
  try {
    prompt = agentPromptFor(request);
  } catch {
    notice(tr("agentInvalid"));
    return;
  }
  if (await writeClipboard(prompt)) {
    if (button.closest("#agent")) {
      agentPreview = request;
      byId("agent-prompt").value = prompt;
    }
    notice(tr("agentCopied"));
    return;
  }
  agentPreview = request;
  location.hash = "agent";
  selectPanel(true);
  byId("agent-preview").open = true;
  const preview = byId("agent-prompt");
  preview.value = prompt;
  preview.focus();
  preview.select();
  notice(tr("agentCopyFallback"));
}

document.addEventListener("click", async event => {
  const agent = event.target.closest("[data-agent-copy]");
  if (agent) {
    await copyAgentPrompt(agent);
    return;
  }
  const languageButton = event.target.closest("[data-lang]");
  if (languageButton) {
    language = languageButton.dataset.lang;
    try { localStorage.setItem("third-bet-language", language); } catch { /* Optional preference. */ }
    applyLanguage();
  }
  const focusLink = event.target.closest("[data-task-link], [data-ready-link]");
  if (focusLink && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    focusedTask = focusLink.dataset.taskLink || "";
    byId("task-query").value = focusedTask;
    byId("task-kind").value = "all";
    byId("task-state").value = focusedTask ? "all" : "ready";
    taskPage = 0;
    const destination = new URL(location.href);
    destination.hash = "tasks";
    if (focusedTask) destination.searchParams.set("task", focusedTask);
    else destination.searchParams.delete("task");
    history.pushState(null, "", destination);
    renderTasks();
    selectPanel(true);
  }
  const copy = event.target.closest("[data-copy]");
  if (copy) notice(await writeClipboard(copy.dataset.copy) ? tr("copied") : copy.dataset.copy);
});

window.addEventListener("hashchange", () => selectPanel(true));
window.addEventListener("popstate", () => {
  focusedTask = new URLSearchParams(location.search).get("task") || "";
  byId("task-query").value = focusedTask;
  byId("task-kind").value = "all";
  byId("task-state").value = "all";
  taskPage = 0;
  renderTasks();
  selectPanel(true);
});

byId("task-query").value = focusedTask;
applyLanguage();
selectPanel(Boolean(location.hash));
loadRegistry();
refreshGitHub();
