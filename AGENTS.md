# 奇乐 MAX（qile）· Agent 工作约束

本文件与仓库内 **Superpowers / web3-fe-superpowers 系 skills**（`.cursor/skills/`）共同约束 AI 辅助开发流程。与 **`.cursor/superpowers-pipeline.json`** 配套使用：流水线定义步骤依赖，本文定义**何时必选**、**本仓库特例**与**验证口径**。

## 指令优先级

1. **用户在本对话中的明确指令**（最高）
2. **本文件 `AGENTS.md`**
3. **已加载的 Skill**（覆盖默认系统行为中与 skill 冲突的部分）
4. **平台默认系统提示**（最低）

若用户明确禁止某流程（例如「不要 TDD」），以用户为准。

## Superpowers 核心门禁（必遵守）

### 1. 每轮先检视 Skill（`using-skills`）

在做出实质性修改、给出实现方案或声称「可以合并」之前：

- 必须按 **`using-skills`** 的语义检查：是否存在**哪怕约 1% 可能**适用的 skill。
- 适用则 **Read** 对应 `SKILL.md` 并遵循；不适用则说明为何跳过（避免无理由绕过）。

### 2. 流水线步骤（与 `superpowers-pipeline.json` 对齐）

默认阶段顺序（细节以流水线 JSON 为准）：

| 阶段 | Skill | 要求 |
|------|--------|------|
| 门禁 | `using-skills` | 每轮必检 |
| 本仓前端约定 | `qile-uniapp-frontend` | **凡修改** `*.vue`、`pages.json`、`manifest.json`、分包页面、小程序相关逻辑时**必读** |
| Buglist → Spec | `excel-buglist-to-agent-spec` | 处理 **`bugfix/caseSource/*.xlsx`**、或要把表格 bug 转成各端可执行用例时**必读** |
| 实现期 TDD | `test-driven-development` | 以 skill 为准；本仓库若无现成单测基建，**不得**用「无测试」绕过 **verification-before-completion** 中的可验证证据要求 |
| 变更 skills / 脚本后 | `superpowers-change-testing` | 修改 **`.cursor/skills/`**、**`.cursor/superpowers-pipeline.json`** 或与 Superpowers 安装相关的 `scripts/` 时，按该 skill 的路径矩阵执行检查 |
| 声称完成前 | `verification-before-completion` | **禁止**在未运行可证明结论的命令、未阅读输出的情况下声称「完成 / 通过 / 已修复」 |
| 提交前审查（可选） | `fomox-ai-code-review` | 流水线中为可选；团队要求 Code Review 时启用 |

### 3. 需求复杂或易跑偏时（建议）

- **`writing-plans`** / **`brainstorming`**：大需求、多方案、接口/产品未定时，先收敛再写代码。
- **`superpowers-intent-trace`**：调试 superpowers 提示词或需**留痕「用户意图 vs Agent 理解」**时使用（见 skill 内路径约定）。

### 4. 安装或大规模更新 skills 之后

- 执行：`node .cursor/skills/dev-ops/scan-prompt-environment.mjs`（或 `SKIP_WRITE=1` 仅控制台），并按 **`scanning-prompt-environment`** 解读报告。
- 同步远端 superpowers 资源：见 **`sync-web3-skills`** / **`dev-ops/skills.md`**（`run-web3-skills-install.sh`、`.env.web3-skills`）。

## 本仓库技术上下文（摘要）

- **栈**：uni-app（Vue 2）、uView、mescroll、分包 `package*` / `pages/strange*` 等。
- **详细约定**：一律以 **`qile-uniapp-frontend`** 为准，勿凭「通用 Vue」臆测路径与请求层。

## 验证与「完成」的最低标准

- 由 **`verification-before-completion`** 定义：何类声明必须附**本轮**命令输出证据。
- 小程序端若暂无自动化测试，最低限度为：**可复现步骤 + 构建/ lint（若项目已配置）+ 与改动相关的手动验收点**；不得仅依赖「代码已改」。

## 相关路径速查

| 路径 | 用途 |
|------|------|
| `.cursor/superpowers-pipeline.json` | 本仓 Superpowers 步骤与依赖 |
| `.cursor/skills/` | 已安装的 skills（含 superpowers 与业务扩展） |
| `.cursor/skills/local-skills.registry.json` | 本地扩展 skill 注册与降级策略 |
| `bugfix/caseSource/spec/` | Excel buglist 经 `excel-buglist-to-agent-spec` 生成物（若已生成） |

---

**维护说明**：调整门禁或优先级时，应同步更新 **`.cursor/superpowers-pipeline.json`** 与本文，并跑一次 **`scan-prompt-environment`**，避免 AGENTS、流水线与 registry 表述冲突。
