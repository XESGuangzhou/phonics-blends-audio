#!/usr/bin/env python3
"""
自动扫描 audio/ 目录并生成 audio-manifest.json（《20天辅音组合训练营》独立音频站）。

支持命名规则（不区分大小写，支持 .mp3 / .m4a / .aac / .ogg / .wav，优先 .mp3）：
  1. 推荐规范命名：day01-1.m4a ~ day20-3.m4a（前 10 天 1/2，后 10 天 1/2/3）
  2. 兼容原前 10 天命名：1a/1b ~ 10a/10b（a→1, b→2）
  3. 兼容原后 10 天命名：gl pl sl1..3、br cr dr1..3、sh bl fr1..3 等
  数字含义: 1 = 单词和拼读/读音, 2 = 开口说句子, 3 = 单词小火车（可选，存在时页面自动显示第 3 张卡片）
"""

import json
import re
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "audio"
MANIFEST_PATH = ROOT / "audio-manifest.json"

EXT_PRIORITY = {".mp3": 1, ".m4a": 2, ".aac": 3, ".ogg": 4, ".wav": 5}

DAYS = [
    {"day": 1,  "key": "day01", "aliases": ["day01", "day1", "d01", "d1", "1", "sh_head", "shhead"]},
    {"day": 2,  "key": "day02", "aliases": ["day02", "day2", "d02", "d2", "2", "sh_tail", "shtail"]},
    {"day": 3,  "key": "day03", "aliases": ["day03", "day3", "d03", "d3", "3", "ch"]},
    {"day": 4,  "key": "day04", "aliases": ["day04", "day4", "d04", "d4", "4", "th_voiceless", "th1"]},
    {"day": 5,  "key": "day05", "aliases": ["day05", "day5", "d05", "d5", "5", "th_voiced", "th2"]},
    {"day": 6,  "key": "day06", "aliases": ["day06", "day6", "d06", "d6", "6", "wh"]},
    {"day": 7,  "key": "day07", "aliases": ["day07", "day7", "d07", "d7", "7", "ng"]},
    {"day": 8,  "key": "day08", "aliases": ["day08", "day8", "d08", "d8", "8", "ck"]},
    {"day": 9,  "key": "day09", "aliases": ["day09", "day9", "d09", "d9", "9", "review1", "digraphs"]},
    {"day": 10, "key": "day10", "aliases": ["day10", "d10", "10", "blclfl", "bl_cl_fl"]},
    {"day": 11, "key": "day11", "aliases": ["day11", "d11", "11", "glplsl", "gl_pl_sl"]},
    {"day": 12, "key": "day12", "aliases": ["day12", "d12", "12", "brcrdr", "br_cr_dr"]},
    {"day": 13, "key": "day13", "aliases": ["day13", "d13", "13", "frgrtr", "fr_gr_tr"]},
    {"day": 14, "key": "day14", "aliases": ["day14", "d14", "14", "sksmsn", "sk_sm_sn"]},
    {"day": 15, "key": "day15", "aliases": ["day15", "d15", "15", "spstsw", "sp_st_sw"]},
    {"day": 16, "key": "day16", "aliases": ["day16", "d16", "16", "ndnt", "nd_nt"]},
    {"day": 17, "key": "day17", "aliases": ["day17", "d17", "17", "mpft", "mp_ft"]},
    {"day": 18, "key": "day18", "aliases": ["day18", "d18", "18", "skstsp", "sk_st_sp"]},
    {"day": 19, "key": "day19", "aliases": ["day19", "d19", "19", "strsprspl", "str_spr_spl"]},
    {"day": 20, "key": "day20", "aliases": ["day20", "d20", "20", "shblfr", "sh_bl_fr", "challenge"]},
]

ALIAS_TO_KEY = {a: d["key"] for d in DAYS for a in d["aliases"]}


def normalize_stem(stem: str):
    s = stem.strip().lower()
    # Pattern 1: 1a / 10b style
    m_ab = re.match(r"^(\d{1,2})([ab])$", s)
    if m_ab:
        num, ab = m_ab.group(1), m_ab.group(2)
        if num in ALIAS_TO_KEY:
            return ALIAS_TO_KEY[num], ("1" if ab == "a" else "2")
    # Pattern 2: <prefix>[-_ ]?<1|2|3>
    m = re.match(r"^(.+?)[-_\s]?([123])$", s)
    if not m:
        return None, None
    raw_prefix, slot = m.group(1), m.group(2)
    compact = re.sub(r"[\s\-/]+", "", raw_prefix)
    if compact in ALIAS_TO_KEY:
        return ALIAS_TO_KEY[compact], slot
    no_under = compact.replace("_", "")
    if no_under in ALIAS_TO_KEY:
        return ALIAS_TO_KEY[no_under], slot
    return None, None


def main():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    days_map = {d["key"]: {"1": None, "2": None, "3": None} for d in DAYS}
    chosen_prio = {}
    warnings = []

    for entry in sorted(AUDIO_DIR.iterdir()):
        if not entry.is_file():
            continue
        ext = entry.suffix.lower()
        if ext not in EXT_PRIORITY:
            warnings.append(f"[忽略非音频文件] {entry.name}")
            continue
        key, slot = normalize_stem(entry.stem)
        if not key:
            warnings.append(f"[命名无法识别] {entry.name}")
            continue
        prio = EXT_PRIORITY[ext]
        rel = f"audio/{quote(entry.name)}"
        slot_id = (key, slot)
        if slot_id in chosen_prio:
            if prio < chosen_prio[slot_id]:
                warnings.append(f"[重复槽位，高优先覆盖] {key}-{slot}: {entry.name}")
                days_map[key][slot] = rel
                chosen_prio[slot_id] = prio
            else:
                warnings.append(f"[重复槽位，已跳过] {key}-{slot}: {entry.name}")
        else:
            days_map[key][slot] = rel
            chosen_prio[slot_id] = prio

    manifest = {
        "product": "20天辅音组合自然拼读训练营",
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "days": days_map,
    }
    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    filled_core = sum(1 for d in days_map.values() for s in ("1", "2") if d[s])
    filled_train = sum(1 for d in days_map.values() if d["3"])
    print(f"[OK] 已生成 {MANIFEST_PATH.name}：核心槽位 {filled_core}/40，单词小火车 {filled_train}/20")
    for w in warnings:
        print(" ", w)
    missing = [f"{d['key']}-{s}" for d in DAYS for s in ("1", "2") if not days_map[d["key"]][s]]
    if missing:
        print("  [缺失核心槽位]", ", ".join(missing))


if __name__ == "__main__":
    main()
