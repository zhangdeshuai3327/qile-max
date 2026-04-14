#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
将多平台分区的 buglist xlsx 转为 Agent 可读的 Markdown + manifest.json。

依赖: pip install openpyxl
"""

from __future__ import annotations

import argparse
import json
import re
from datetime import date, datetime
from pathlib import Path

try:
    import openpyxl
except ImportError:
    raise SystemExit("请先安装: pip install openpyxl")

HEADER_TO_KEY = {
    "位置": "module",
    "问题": "description",
    "对应图片": "image",
    "蓝湖地址": "design",
    "提出时间": "reported_at",
    "提出人": "reporter",
    "开发完成情况": "dev_status",
    "开发备注": "dev_note",
    "最终核实": "verify",
}

PLATFORM_SLUG = {
    "小程序": "mp-weixin",
    "微信": "mp-weixin",
    "微信小程序": "mp-weixin",
    "ios": "ios",
    "iOS": "ios",
    "IOS": "ios",
    "安卓": "android",
    "Android": "android",
    "android": "android",
    "H5": "h5",
    "h5": "h5",
}


def _slug_platform(raw: str) -> str:
    s = (raw or "").strip()
    return PLATFORM_SLUG.get(s, re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-") or "unknown")


def _cell_str(v) -> str:
    if v is None:
        return ""
    if isinstance(v, datetime):
        return v.strftime("%Y-%m-%d")
    if isinstance(v, date):
        return v.isoformat()
    return str(v).strip()


def _split_phenomenon_solution(text: str) -> tuple[str, str]:
    if not text:
        return "", ""
    for sep in ("解决方案：", "解决方案:", "解决：", "方案："):
        if sep in text:
            i = text.index(sep)
            return text[:i].strip(), (text[i + len(sep) :]).strip()
    return text.strip(), ""


def _discover_segments(ws) -> list[tuple[int, int, str]]:
    """返回 [(start_col, end_col_inclusive, platform_label), ...] 按列序。"""
    max_col = ws.max_column or 0
    starts: list[tuple[int, str]] = []
    for c in range(1, max_col + 1):
        v = _cell_str(ws.cell(1, c).value)
        if v:
            starts.append((c, v))
    if not starts:
        return [(1, max_col, "unknown")]
    segments = []
    for i, (sc, label) in enumerate(starts):
        ec = (starts[i + 1][0] - 1) if i + 1 < len(starts) else max_col
        segments.append((sc, ec, label))
    return segments


def _header_map_for_segment(ws, sc: int, ec: int) -> dict[str, int]:
    """标准 key -> 列索引"""
    key_to_col: dict[str, int] = {}
    for c in range(sc, ec + 1):
        h = _cell_str(ws.cell(2, c).value)
        if not h:
            continue
        key = HEADER_TO_KEY.get(h)
        if key:
            key_to_col[key] = c
    return key_to_col


def _row_record(ws, row: int, key_to_col: dict[str, int]) -> dict[str, str]:
    out: dict[str, str] = {}
    for k, c in key_to_col.items():
        out[k] = _cell_str(ws.cell(row, c).value)
    return out


def _render_frontend_md(
    platform_slug: str,
    platform_label: str,
    stem: str,
    xlsx_path: str,
    cases: list[dict],
) -> str:
    title = {
        "mp-weixin": "前端 Spec · 微信小程序（uni-app）",
        "ios": "前端 Spec · iOS",
        "android": "前端 Spec · Android",
        "h5": "前端 Spec · H5",
    }.get(platform_slug, f"前端 Spec · {platform_label}")
    lines = [
        f"# {title} — {stem}",
        "",
        f"> 源表：`{xlsx_path}`",
        "",
        "---",
        "",
    ]
    for c in cases:
        bid = c["id"]
        mod = c.get("module") or "（未填位置）"
        desc = c.get("description") or ""
        phen, sol = _split_phenomenon_solution(desc)
        summary = (desc[:80] + "…") if len(desc) > 80 else (desc or mod)
        lines.append(f"## [{bid}] {mod}")
        lines.append("")
        lines.append("### 元数据")
        lines.append("")
        lines.append("| 字段 | 值 |")
        lines.append("|------|-----|")
        lines.append(f"| 平台 | {platform_label} |")
        lines.append(f"| 位置 / 模块 | {mod} |")
        lines.append(f"| 源表行 | {c['row_index']} |")
        lines.append(f"| 提出人 | {c.get('reporter') or '—'} |")
        lines.append(f"| 提出时间 | {c.get('reported_at') or '—'} |")
        lines.append(f"| 开发完成 | {c.get('dev_status') or '—'} |")
        if c.get("dev_note"):
            lines.append(f"| 开发备注 | {c['dev_note']} |")
        lines.append(f"| 最终核实 | {c.get('verify') or '—'} |")
        lines.append("")
        lines.append("### 现象与期望")
        lines.append("")
        lines.append("**现象（当前）**  ")
        lines.append(phen or desc or "—")
        lines.append("")
        lines.append("**期望（正确行为）**  ")
        lines.append(sol or "待与产品/设计确认（参见蓝湖）")
        lines.append("")
        lines.append("### 复现步骤")
        lines.append("")
        lines.append(f"1. 从「{mod}」进入相关页面（路径待实现侧在代码中确认）")
        lines.append("2. 按现象描述操作直至触发问题")
        lines.append("")
        lines.append("### 证据与设计")
        lines.append("")
        lines.append(f"- 截图 / 附件：{c.get('image') or '—'}")
        lines.append(f"- 蓝湖：{c.get('design') or '—'}")
        lines.append("")
        lines.append("### 验收标准（测试可执行）")
        lines.append("")
        lines.append("- [ ] 按复现步骤操作后，问题现象不再出现")
        lines.append("- [ ] 界面与交互与期望一致（有蓝湖则以蓝湖为准）")
        lines.append("")
        lines.append("### 实现线索（可选）")
        lines.append("")
        lines.append(f"- 关键词：`{mod}` → 在仓库中检索页面路径 / 分包 / 组件")
        lines.append("")
        lines.append("---")
        lines.append("")
    return "\n".join(lines).rstrip() + "\n"


def main() -> None:
    ap = argparse.ArgumentParser(description="xlsx buglist → agent markdown specs")
    ap.add_argument("xlsx", type=Path, help="输入 .xlsx")
    ap.add_argument("-o", "--out", type=Path, required=True, help="输出目录")
    ap.add_argument("--sheet", type=str, default=None, help="工作表名（默认首张）")
    args = ap.parse_args()

    wb = openpyxl.load_workbook(args.xlsx, data_only=True)
    ws = wb[args.sheet] if args.sheet else wb.active
    stem = args.xlsx.stem
    xlsx_rel = str(args.xlsx).replace("\\", "/")

    segments = _discover_segments(ws)
    out_dir = args.out
    out_dir.mkdir(parents=True, exist_ok=True)

    by_platform: dict[str, list[dict]] = {}
    manifest_cases: list[dict] = []

    for sc, ec, plat_label in segments:
        slug = _slug_platform(plat_label)
        key_to_col = _header_map_for_segment(ws, sc, ec)
        if not key_to_col:
            continue
        for r in range(3, (ws.max_row or 0) + 1):
            rec = _row_record(ws, r, key_to_col)
            if not (rec.get("description") or rec.get("module")):
                continue
            bid = f"{stem}-{slug}-{r}"
            case = {
                "id": bid,
                "platform": slug,
                "platform_label": plat_label,
                "row_index": r,
                **rec,
            }
            by_platform.setdefault(slug, []).append(case)
            manifest_cases.append(
                {
                    "id": bid,
                    "platform": slug,
                    "row_index": r,
                    "module": rec.get("module", ""),
                    "summary": (rec.get("description") or rec.get("module") or "")[:120],
                }
            )

    # Markdown per platform
    for slug, cases in by_platform.items():
        label = cases[0]["platform_label"] if cases else slug
        fname = {
            "mp-weixin": "frontend-mp-weixin.md",
            "ios": "frontend-ios.md",
            "android": "frontend-android.md",
            "h5": "frontend-h5.md",
        }.get(slug, f"frontend-{slug}.md")
        body = _render_frontend_md(slug, label, stem, xlsx_rel, cases)
        (out_dir / fname).write_text(body, encoding="utf-8")

    # QA checklist
    qa_lines = [
        f"# 回归清单 · {stem}",
        "",
        f"源表：`{xlsx_rel}`",
        "",
        "| ID | 平台 | 模块 | 摘要 | 结果 |",
        "|----|------|------|------|------|",
    ]
    for m in sorted(manifest_cases, key=lambda x: (x["platform"], x["row_index"])):
        summ = m["summary"].replace("|", "\\|")
        mod = m.get("module", "").replace("|", "\\|")
        qa_lines.append(f"| {m['id']} | {m['platform']} | {mod} | {summ} | ☐ |")
    qa_lines.append("")
    (out_dir / "qa-checklist.md").write_text("\n".join(qa_lines), encoding="utf-8")

    (out_dir / "manifest.json").write_text(
        json.dumps({"source": xlsx_rel, "cases": manifest_cases}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    print(f"写入 {len(manifest_cases)} 条 case → {out_dir}")


if __name__ == "__main__":
    main()
