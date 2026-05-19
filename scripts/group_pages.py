#!/usr/bin/env python3
"""
将去重后的帧按"页面"分组。

策略：
1. OB 起始检测：跳过 splash 之前的帧（防御已有 raw-dedup-t7 包含 OB 前帧）
2. 黑屏过渡检测：dark_pct > 99% 的帧 = 页面边界
3. 同一页内允许任意视觉变化（视频转场、动效、文案出现都属于一页）
4. 每页一个子文件夹

用法：
  python3 group_pages.py <dedup_dir> [reference_splash.jpg] [dark_threshold]
"""
import sys
import os
import shutil
import json
from PIL import Image
import imagehash

INTERVAL_SEC = 0.5
DEFAULT_DARK_THRESHOLD = 95   # 黑屏过渡阈值（暗像素占比 %）
DEFAULT_TIME_GAP_SEC = 1.5    # 去重后相邻帧时间差超此值视为页面边界
SPLASH_TPL_THRESHOLD = 12


def dark_pct(img):
    gray = img.convert('L')
    px = list(gray.getdata())
    return sum(1 for p in px if p < 30) / len(px) * 100


def frame_idx(filename):
    return int(filename.replace('f', '').replace('.jpg', ''))


def time_for(filename):
    return frame_idx(filename) * INTERVAL_SEC


def find_ob_start(files, dedup_dir, reference_path):
    """在 dedup 结果里找 OB 起始帧。"""
    if reference_path and os.path.exists(reference_path):
        ref_h = imagehash.phash(Image.open(reference_path))
        for i, f in enumerate(files):
            h = imagehash.phash(Image.open(os.path.join(dedup_dir, f)))
            if (h - ref_h) <= SPLASH_TPL_THRESHOLD:
                return i, f'splash 模板匹配（距离 {h - ref_h}）'
    # 兜底：暗像素启发
    for i, f in enumerate(files):
        img = Image.open(os.path.join(dedup_dir, f))
        if 85 <= dark_pct(img) <= 98:
            return i, f'暗像素启发'
    return 0, '未检测到 splash'


def group_pages(dedup_dir, reference_path=None,
                dark_threshold=DEFAULT_DARK_THRESHOLD,
                time_gap_threshold=DEFAULT_TIME_GAP_SEC):
    parent = os.path.dirname(dedup_dir.rstrip('/'))
    out_dir = os.path.join(parent, 'pages')
    os.makedirs(out_dir, exist_ok=True)

    files = sorted([f for f in os.listdir(dedup_dir) if f.endswith('.jpg')])
    if not files:
        print('没找到 .jpg')
        return 0

    # 1. OB 起始检测
    start_idx, start_reason = find_ob_start(files, dedup_dir, reference_path)
    files_active = files[start_idx:]
    print(f'OB 起始：第 {start_idx + 1} 帧 `{files[start_idx]}` (t={time_for(files[start_idx]):.1f}s) — {start_reason}')
    print(f'忽略 OB 前帧：{start_idx} 张')

    # 2. 标记黑屏过渡帧
    transitions = set()
    for f in files_active:
        img = Image.open(os.path.join(dedup_dir, f))
        if dark_pct(img) > dark_threshold:
            transitions.add(f)
    print(f'信号 A — 黑屏过渡 (dark_pct>{dark_threshold}%)：{len(transitions)} 张')

    # 3. 标记"时间间隔大"边界（前一帧停留过久 = 上一页结束）
    boundaries_by_gap = set()
    for i in range(1, len(files_active)):
        prev_t = time_for(files_active[i - 1])
        curr_t = time_for(files_active[i])
        if (curr_t - prev_t) > time_gap_threshold:
            boundaries_by_gap.add(files_active[i])
    print(f'信号 B — 时间间隔 > {time_gap_threshold}s：{len(boundaries_by_gap)} 个边界点')

    # 4. 综合两个信号分组
    pages = []
    current = []
    for f in files_active:
        if f in transitions:
            if current:
                pages.append(current)
                current = []
            # 黑屏帧本身不入任何页
            continue
        if f in boundaries_by_gap and current:
            # 时间间隔信号：在该帧之前断开
            pages.append(current)
            current = []
        current.append(f)
    if current:
        pages.append(current)
    print(f'分组结果：{len(pages)} 个页面')

    # 4. 复制每页帧到子文件夹
    manifest = []
    for i, page_frames in enumerate(pages, 1):
        page_dir = os.path.join(out_dir, f'page-{i:02d}')
        os.makedirs(page_dir, exist_ok=True)
        for f in page_frames:
            src = os.path.join(dedup_dir, f)
            dst = os.path.join(page_dir, f)
            shutil.copy(src, dst)
        t_start = time_for(page_frames[0])
        t_end = time_for(page_frames[-1])
        manifest.append({
            'page': i,
            'frames': page_frames,
            'frame_count': len(page_frames),
            't_start_sec': round(t_start, 1),
            't_end_sec': round(t_end, 1),
            'duration_sec': round(t_end - t_start + INTERVAL_SEC, 1)
        })

    # 5. 报告
    with open(os.path.join(out_dir, '_grouping_report.md'), 'w', encoding='utf-8') as fh:
        fh.write(f'# 页面自动分组报告\n\n')
        fh.write(f'- 输入：`{dedup_dir}`\n')
        fh.write(f'- 总帧数：{len(files)}\n')
        fh.write(f'- OB 起始：第 {start_idx + 1} 帧（{start_reason}）\n')
        fh.write(f'- 信号 A — 黑屏过渡（dark_pct>{dark_threshold}%）：{len(transitions)} 张\n')
        fh.write(f'- 信号 B — 时间间隔 > {time_gap_threshold}s：{len(boundaries_by_gap)} 个边界点\n')
        fh.write(f'- 分组结果：**{len(pages)} 个页面**\n\n')
        fh.write(f'## 注意事项\n\n')
        fh.write(f'- 一个 page = 视频中一个"语义页面"（即便内部有多个动效/转场，也算同一页）\n')
        fh.write(f'- "起始帧"通常是该页面刚出现的状态（如文案刚出现/视频刚开始）\n')
        fh.write(f'- "末尾帧"通常是该页面静止的最终状态（用户点 CONTINUE 前最久看到的画面）\n\n')
        fh.write(f'## 自动分组结果\n\n')
        fh.write(f'| Page | 帧数 | 起止时间 | 时长 | 起始帧 | 末尾帧 |\n')
        fh.write(f'|---|---|---|---|---|---|\n')
        for m in manifest:
            fh.write(f'| {m["page"]:02d} | {m["frame_count"]} | {m["t_start_sec"]:.1f}–{m["t_end_sec"]:.1f}s | {m["duration_sec"]:.1f}s | `{m["frames"][0]}` | `{m["frames"][-1]}` |\n')

    with open(os.path.join(out_dir, '_grouping_manifest.json'), 'w', encoding='utf-8') as fh:
        json.dump(manifest, fh, ensure_ascii=False, indent=2)

    print(f'\n✓ 输出：{out_dir}/')
    return len(pages)


if __name__ == '__main__':
    if len(sys.argv) < 2:
        print('用法：python3 group_pages.py <dedup_dir> [reference_splash.jpg] [dark_threshold]')
        sys.exit(1)
    dedup_dir = sys.argv[1]
    ref = sys.argv[2] if len(sys.argv) >= 3 else None
    dark_t = int(sys.argv[3]) if len(sys.argv) >= 4 else DEFAULT_DARK_THRESHOLD
    group_pages(dedup_dir, ref, dark_t)
