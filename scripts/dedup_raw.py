#!/usr/bin/env python3
"""
Dedup raw frames + OB 起始检测。

策略：
1. OB 起始检测（双层兜底）：
   - 优先：pHash 模板匹配（与 reference splash 图比对）
   - 兜底：暗像素占比启发（85%~98% 暗像素 = 接近 Arvin 风格的 splash）
   起始之前的帧（桌面/WLAN 弹窗/黑屏过渡）全部丢弃
2. 去重（pHash + 锚点比对）：
   - 起始帧设为锚
   - 距离 ≤ THRESHOLD：丢弃（视觉重复，记入 group_size）
   - 距离 > THRESHOLD：保留为新锚

用法：python3 dedup_raw.py <input_raw_dir> [threshold] [reference_splash.jpg]
"""
import sys
import os
import shutil
import json
from PIL import Image
import imagehash

THRESHOLD = 7  # 汉明距离阈值
INTERVAL_SEC = 0.5
SPLASH_TPL_THRESHOLD = 12  # 模板匹配阈值（splash 找首帧）
DARK_PCT_MIN = 85  # 启发：splash 暗像素占比下限
DARK_PCT_MAX = 98  # splash 暗像素占比上限（>98 视为纯黑过渡）


def dark_pct(img):
    """计算"非常暗"像素占比（灰度 < 30）"""
    gray = img.convert('L')
    px = list(gray.getdata())
    return sum(1 for p in px if p < 30) / len(px) * 100


def find_ob_start(raw_dir, files, reference_path=None):
    """找 OB 实际开始的帧索引。返回 (index, reason)"""
    # 策略 1：模板匹配
    if reference_path and os.path.exists(reference_path):
        ref_h = imagehash.phash(Image.open(reference_path))
        for i, f in enumerate(files):
            h = imagehash.phash(Image.open(os.path.join(raw_dir, f)))
            if (h - ref_h) <= SPLASH_TPL_THRESHOLD:
                return i, f'splash 模板匹配（pHash 距离 {h - ref_h} ≤ {SPLASH_TPL_THRESHOLD}）'

    # 策略 2：暗像素启发
    for i, f in enumerate(files):
        img = Image.open(os.path.join(raw_dir, f))
        dp = dark_pct(img)
        if DARK_PCT_MIN <= dp <= DARK_PCT_MAX:
            return i, f'暗像素启发（{dp:.1f}% 暗像素，在 [{DARK_PCT_MIN}, {DARK_PCT_MAX}] 范围）'

    return 0, '未识别到 splash，从头开始'

def dedup(raw_dir, threshold=THRESHOLD, reference_path=None, suffix=None):
    if suffix is None:
        suffix = f'-dedup-t{threshold}'
    out_dir = raw_dir.rstrip('/') + suffix
    os.makedirs(out_dir, exist_ok=True)

    files = sorted([f for f in os.listdir(raw_dir) if f.endswith('.jpg')])
    if not files:
        print('没找到 .jpg 文件')
        return

    # ─── OB 起始检测 ───
    start_idx, start_reason = find_ob_start(raw_dir, files, reference_path)
    skipped_before = files[:start_idx]
    files_kept = files[start_idx:]
    print(f'  OB 起始：第 {start_idx + 1} 帧 (`{files[start_idx]}`, t={start_idx * INTERVAL_SEC + 0.5:.1f}s) — {start_reason}')
    print(f'  跳过前 {len(skipped_before)} 帧（桌面/系统弹窗/黑屏过渡）')

    kept = []
    anchor_hash = None

    for f in files_kept:
        img = Image.open(os.path.join(raw_dir, f))
        h = imagehash.phash(img)
        if anchor_hash is None or (h - anchor_hash) > threshold:
            kept.append({
                'filename': f,
                'hash': str(h),
                'group_size': 1,
                'dropped_files': []
            })
            anchor_hash = h
        else:
            kept[-1]['group_size'] += 1
            kept[-1]['dropped_files'].append(f)

    # 复制保留的帧
    for item in kept:
        shutil.copy(os.path.join(raw_dir, item['filename']), os.path.join(out_dir, item['filename']))

    # 生成 manifest
    manifest = []
    for item in kept:
        n = int(item['filename'].replace('f', '').replace('.jpg', ''))
        t_start = n * INTERVAL_SEC
        t_end = (n + item['group_size'] - 1) * INTERVAL_SEC
        manifest.append({
            'file': item['filename'],
            't_start_sec': round(t_start, 1),
            't_end_sec': round(t_end, 1),
            'duration_sec': round(t_end - t_start, 1),
            'group_size': item['group_size'],
            'dropped': item['dropped_files']
        })

    manifest_path = os.path.join(out_dir, '_dedup_manifest.json')
    with open(manifest_path, 'w', encoding='utf-8') as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    # 文本报告
    report_path = os.path.join(out_dir, '_dedup_report.md')
    with open(report_path, 'w', encoding='utf-8') as f:
        f.write(f'# 去重报告\n\n')
        f.write(f'- 输入目录：`{raw_dir}`\n')
        f.write(f'- 阈值（pHash 汉明距离）：{threshold}\n')
        f.write(f'- 抽帧间隔：{INTERVAL_SEC}s\n')
        f.write(f'- 原始帧数：{len(files)}\n')
        f.write(f'- OB 起始检测：第 {start_idx + 1} 帧（{start_reason}）\n')
        f.write(f'- 跳过 OB 前帧：{len(skipped_before)} 张（桌面/系统弹窗/黑屏过渡）\n')
        f.write(f'- 保留帧数：**{len(kept)}**\n')
        f.write(f'- 整体压缩率：{(1 - len(kept)/len(files))*100:.0f}%\n\n')
        f.write(f'## 保留帧清单（按时间顺序）\n\n')
        f.write(f'| 文件 | 时间 (s) | 覆盖时长 (s) | 代表的连续重复帧数 |\n')
        f.write(f'|---|---|---|---|\n')
        for item in manifest:
            cover = f'{item["t_start_sec"]:.1f} – {item["t_end_sec"]:.1f}'
            f.write(f'| `{item["file"]}` | {item["t_start_sec"]:.1f} | {cover} ({item["duration_sec"]:.1f}s) | {item["group_size"]} 张 |\n')

    print(f'✓ 完成')
    print(f'  原始：{len(files)} 张')
    print(f'  保留：{len(kept)} 张')
    print(f'  压缩：{(1 - len(kept)/len(files))*100:.0f}%')
    print(f'  输出目录：{out_dir}')
    print(f'  报告：{report_path}')
    return len(kept), len(files)

if __name__ == '__main__':
    if len(sys.argv) < 2:
        print('用法：python3 dedup_raw.py <input_raw_dir> [threshold] [reference_splash.jpg]')
        sys.exit(1)
    raw_dir = sys.argv[1]
    threshold = int(sys.argv[2]) if len(sys.argv) >= 3 else THRESHOLD
    reference = sys.argv[3] if len(sys.argv) >= 4 else None
    dedup(raw_dir, threshold, reference)
