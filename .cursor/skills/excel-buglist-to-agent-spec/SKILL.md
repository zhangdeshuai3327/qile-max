---
name: excel-buglist-to-agent-spec
description: >-
  Normalizes multi-end bug lists from Excel (.xlsx) into agent-ready Markdown
  specs (WeChat mini program / iOS / backend / QA). Use when converting 小程序
  buglist spreadsheets, bugfix/caseSource .xlsx files, or generating executable
  test cases for frontend/backend coding agents.
---

# Excel Buglist → Agent Spec

将表格型 buglist **规范化**为各端 Agent 可直接按条修复、自测的 **Spec + 测试用例** 文本。不替代项目管理工具，只解决「表格语义模糊、缺步骤、多端混表」导致的落地成本。

## 何时启用

- 用户给出 `.xlsx` buglist（尤其含「小程序 / iOS / 安卓」等多列分区）。
- 需要输出给 **前端 Agent**、**客户端 Agent**、**后端 Agent** 或 **测试验收** 的独立 Markdown/YAML。
- 仓库路径类似 `bugfix/caseSource/*.xlsx`。

## 0413 类表格结构（本仓库已验证）

| 层级 | 含义 |
|------|------|
| 第 1 行 | 平台分区标题（如 `A` 列为「小程序」，`W` 列为「ios」），常配合合并单元格 |
| 第 2 行 | 各分区下的列标题 |
| 第 3 行起 | 数据行；**同一行**可能同时承载多端各一列 bug |

**小程序分区常见列**：位置、问题、对应图片、蓝湖地址、提出时间、提出人、开发完成情况、最终核实（未必有「开发备注」）。

**iOS 分区常见列**：同上 + **开发备注**（列集合可能与小程序不完全一致）。

若列名或顺序变化，先按「列标题 → 标准字段」做映射（见 [reference.md](reference.md)），再生成 Spec。

## 工作流程（Agent 必做）

1. **读取 Excel**：优先执行仓库内脚本（见下）；若环境无依赖，让用户粘贴第 1～5 行表头 + 若干样例行，再手工映射列。
2. **识别平台块**：由第 1 行非空单元格得到每个平台的**起始列**；相邻起始列之间为一个块。平台名规范化：`小程序`→`mp-weixin`，`ios`→`ios`，`安卓/Android`→`android`，`H5`→`h5`。
3. **逐行拆分**：对每个数据行、每个平台块：若 **「问题」或「位置」** 任一非空，则生成 **一条** Spec（避免把空列当成 bug）。
4. **补全可执行信息**（从「问题」叙述中抽取或标注 `待补充`）：
   - 复现步骤（编号）
   - 期望结果 / 实际结果
   - 验收标准（可勾选）
   - 证据：截图列、蓝湖链接
5. **分端输出**：每个平台一个主文件 + 可选每条单独文件（大表建议「按平台单文件 + manifest」）。
6. **与工程对齐**：若目标是本仓库 uni-app 小程序前端，修复时叠加项目 skill [qile-uniapp-frontend](../qile-uniapp-frontend/SKILL.md)（路径以 `.cursor/skills/` 下实际为准）。

## 输出目录约定

由调用方指定 `-o`；建议：

```text
bugfix/caseSource/spec/<源文件名去扩展>/
  manifest.json          # 索引：id、平台、位置、摘要、源行号（JSON，便于脚本与 Agent 解析）
  frontend-mp-weixin.md  # 小程序前端 Agent 批量 Spec
  frontend-ios.md        # iOS Agent
  backend.md             # 仅当问题明确涉及接口/数据/权限时由 Agent 增补；脚本默认不生成
  qa-checklist.md        # 测试回归勾选清单
```

## 自动化脚本（推荐）

依赖：`pip install openpyxl`

```bash
python3 .cursor/skills/excel-buglist-to-agent-spec/scripts/xlsx_to_agent_spec.py \
  bugfix/caseSource/0413.xlsx \
  -o bugfix/caseSource/spec/0413
```

脚本行为：检测第 1～2 行平台块与表头，按行拆分多端，生成 `manifest.json` 与各端 `.md`（模板见 [reference.md](reference.md)）。

## 质量门槛（生成后自检）

- 每条 Spec 有 **稳定 ID**（文件名或 manifest 中可追溯源表行号 + 平台）。
- **验收标准** 可被测试人员逐条判定通过/失败，避免「优化一下体验」式模糊句。
- 对「问题」中的**解决方案/备注**与**现象**分段写清，避免 Agent 把方案当现象实现错。

## 延伸阅读

- 各端输出模板与字段词典：[reference.md](reference.md)
