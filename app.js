/* ─────────────────────────────────────────────────────────────
   AI Ads 竞品 OB 分析中心 · 主逻辑
   ─────────────────────────────────────────────────────────────
   依赖: data.js (window.COMPETITORS, window.TAG_LIBRARY, window.SCORING_ANCHORS)
        Chart.js (window.Chart)
   ───────────────────────────────────────────────────────────── */

const COLORS = {
  emotion:     '#D85A30',
  expectation: '#378ADD',
  value:       '#1D9E75',
  primary:     '#5145CD'
};

// 用于跨竞品对比时给每个竞品分配颜色
const COMPETITOR_PALETTE = ['#5145CD', '#D85A30', '#1D9E75', '#378ADD', '#D4537E', '#BA7517', '#888780'];

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  renderOverview();
  renderDeepDiveSelector();
  renderCompareSelector();
  renderPatterns();
  renderMethodologyAnchors();
  initImageOverlay();
  initTagDetailOverlay();
  updateHeaderCount();
});

/* ───────────────── Tab 切换 ───────────────── */
function initTabs() {
  document.querySelectorAll('.tab-button').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.tab;
      document.querySelectorAll('.tab-button').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.toggle('active', p.id === 'tab-' + id));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

function updateHeaderCount() {
  const total = window.COMPETITORS.length;
  const complete = window.COMPETITORS.filter(c => c.status === 'complete').length;
  document.getElementById('cnt-total').textContent = `${complete}/${total}`;
}

/* ───────────────── Tab 1: 总览 ───────────────── */
function renderOverview() {
  const grid = document.getElementById('competitor-grid');
  grid.innerHTML = '';
  window.COMPETITORS.forEach(c => {
    if (c.status === 'pending') {
      grid.appendChild(buildPendingCard(c));
    } else {
      grid.appendChild(buildCompetitorCard(c));
    }
  });
}

function buildCompetitorCard(c) {
  const div = document.createElement('div');
  div.className = 'competitor-card';
  const variantCount = c.l3?.variants ? c.l3.variants.filter(v => !v.pending).length : 0;
  const totalVariants = c.l3?.variants?.length || 0;
  const variantBadge = totalVariants > 1 ? ` <span class="variant-count">${variantCount}/${totalVariants} 变体</span>` : '';
  div.innerHTML = `
    <div class="competitor-card-status status-complete">已完成</div>
    <div class="competitor-card-header">
      <div class="competitor-logo">${c.logo ? `<img src="${c.logo}" alt="${c.name}">` : c.name[0]}</div>
      <div>
        <div class="competitor-card-title">${c.name}${variantBadge}</div>
        <div class="competitor-card-vendor">${c.vendor || '—'}${c.l0?.reception?.rating ? ` · ⭐ ${c.l0.reception.rating} (${c.l0.reception.ratingsCount})` : ''}</div>
      </div>
    </div>
    <div class="competitor-card-tag">${c.category}</div>
    <div class="competitor-card-meta">
      <div><span class="label">总屏数</span><span class="value">${c.l1?.totalScreens || '—'}</span></div>
      <div><span class="label">商业模式</span><span class="value">${c.l1?.businessModel || '—'}</span></div>
      <div><span class="label">Free Trial</span><span class="value">${c.l1?.freeTrial ? '有' : '无'}</span></div>
    </div>
  `;
  div.addEventListener('click', () => switchToDeepDive(c.id));
  return div;
}

function buildPendingCard(c) {
  const div = document.createElement('div');
  div.className = 'competitor-card pending';
  div.innerHTML = `
    <div class="competitor-card-status status-pending">待填</div>
    <div class="competitor-card-header">
      <div class="competitor-logo" style="background:#ddd; color:#888;">？</div>
      <div>
        <div class="competitor-card-title">${c.name}</div>
        <div class="competitor-card-vendor">${c.vendor || '—'}</div>
      </div>
    </div>
    <div class="competitor-card-tag">${c.category}</div>
    <div style="margin-top:12px; font-size:12px; color:#888;">${c.placeholderNote || '等待视频上传'}</div>
  `;
  return div;
}

function switchToDeepDive(id) {
  document.querySelector('.tab-button[data-tab="deep-dive"]').click();
  setTimeout(() => selectDeepDive(id), 50);
}

/* ───────────────── Tab 2: 单竞品深拆 ───────────────── */
function renderDeepDiveSelector() {
  const sel = document.getElementById('dd-selector');
  sel.innerHTML = '';
  window.COMPETITORS.forEach(c => {
    const btn = document.createElement('button');
    btn.textContent = c.name;
    btn.dataset.id = c.id;
    if (c.status === 'pending') btn.disabled = true;
    btn.addEventListener('click', () => selectDeepDive(c.id));
    sel.appendChild(btn);
  });
  const firstComplete = window.COMPETITORS.find(c => c.status === 'complete');
  if (firstComplete) selectDeepDive(firstComplete.id);
}

function selectDeepDive(id) {
  document.querySelectorAll('#dd-selector button').forEach(b => b.classList.toggle('active', b.dataset.id === id));
  const c = window.COMPETITORS.find(x => x.id === id);
  const container = document.getElementById('dd-content');
  if (!c || c.status !== 'complete') {
    container.innerHTML = '<div class="card"><em class="muted">该竞品暂未完成分析</em></div>';
    return;
  }
  container.innerHTML = renderDeepDive(c);
  // 渲染图表（DOM 必须先存在）
  requestAnimationFrame(() => renderMilestoneChart(c));
  // 绑定截图放大
  bindZoomableImages(container);
  // 绑定折叠交互
  bindCollapseHandlers(container);
  // 绑定变体切换
  bindVariantTabs(container, c);
  // 绑定 Paywall 版本切换
  bindPaywallVersionTabs(container);
}

function bindPaywallVersionTabs(container) {
  const tabs = container.querySelectorAll('.paywall-version-tab');
  const panels = container.querySelectorAll('.paywall-version-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const idx = tab.dataset.versionIdx;
      tabs.forEach(t => t.classList.toggle('active', t === tab));
      panels.forEach(p => p.classList.toggle('active', p.dataset.versionIdx === idx));
    });
  });
}

function bindZoomableImages(container) {
  // 解析每个 .milestone-screenshot-block 的 gallery
  container.querySelectorAll('.milestone-screenshot-block, [data-gallery]').forEach(block => {
    let gallery;
    try { gallery = JSON.parse(block.dataset.gallery.replace(/&quot;/g, '"')); } catch { gallery = []; }

    // 主图前后切换按钮
    block.querySelectorAll('.shot-nav').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const dir = parseInt(btn.dataset.dir, 10);
        switchPrimaryShot(block, gallery, dir);
      });
    });

    // 缩略图点击切换主图（不打开放大）；放大改用主图点击
    block.querySelectorAll('.thumb').forEach(thumb => {
      thumb.addEventListener('click', e => {
        e.stopPropagation();
        const i = parseInt(thumb.dataset.thumbIdx, 10);
        setPrimaryShot(block, gallery, i);
      });
    });

    // 主图（primary-shot）点击 → 打开放大，传入 gallery + 当前 idx
    const primary = block.querySelector('.primary-shot');
    if (primary) {
      primary.addEventListener('click', () => {
        const idx = parseInt(block.dataset.current, 10) || 0;
        openImageOverlay(gallery, idx);
      });
    }
  });

  // 不带 gallery 的 zoomable（如 L5 paywall 单图、ASO 缩略图等）
  container.querySelectorAll('img.zoomable').forEach(img => {
    // 跳过已绑定的（带 data-thumb-idx 或 primary-shot）
    if (img.classList.contains('thumb') || img.classList.contains('primary-shot')) return;
    img.addEventListener('click', () => openImageOverlay([img.src], 0));
  });

  // 视频按钮
  container.querySelectorAll('.video-play-btn').forEach(btn => {
    btn.addEventListener('click', () => openVideoModal(btn.dataset.video, btn.dataset.title));
  });
}

function switchPrimaryShot(block, gallery, dir) {
  const cur = parseInt(block.dataset.current, 10) || 0;
  const next = (cur + dir + gallery.length) % gallery.length;
  setPrimaryShot(block, gallery, next);
}

function setPrimaryShot(block, gallery, idx) {
  if (!gallery || idx < 0 || idx >= gallery.length) return;
  block.dataset.current = idx;
  const primary = block.querySelector('.primary-shot');
  if (primary) primary.src = gallery[idx];
  const counter = block.querySelector('.shot-counter');
  if (counter) counter.textContent = `${idx + 1}/${gallery.length}`;
}

function openVideoModal(url, title) {
  let overlay = document.getElementById('video-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'video-overlay';
    overlay.className = 'video-overlay';
    overlay.innerHTML = `
      <div class="video-modal">
        <div class="video-header">
          <span class="video-title"></span>
          <button class="video-close" aria-label="关闭">×</button>
        </div>
        <video class="video-player" controls preload="metadata" playsinline></video>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closeVideoModal();
    });
    overlay.querySelector('.video-close').addEventListener('click', closeVideoModal);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && overlay.classList.contains('show')) closeVideoModal();
    });
  }
  overlay.querySelector('.video-title').textContent = title || '';
  const video = overlay.querySelector('.video-player');
  video.src = url;
  video.load();
  overlay.classList.add('show');
  setTimeout(() => video.play().catch(() => {}), 100);
}

function closeVideoModal() {
  const overlay = document.getElementById('video-overlay');
  if (!overlay) return;
  const video = overlay.querySelector('.video-player');
  video.pause();
  video.src = '';
  overlay.classList.remove('show');
}

function bindVariantTabs(container, c) {
  const tabs = container.querySelectorAll('.variant-tab[data-variant-key]');
  const overlayBtn = container.querySelector('.variant-tab[data-action="overlay"]');
  tabs.forEach(tab => {
    if (tab.disabled) return;
    tab.addEventListener('click', () => {
      const key = tab.dataset.variantKey;
      tabs.forEach(t => t.classList.toggle('active', t === tab));
      if (overlayBtn) overlayBtn.classList.remove('active');
      // 重新渲染变体内容
      const variant = c.l3.variants.find(v => v.key === key);
      const slot = container.querySelector(`#l3-content-${c.id}`);
      if (slot) {
        slot.innerHTML = renderL3Variant(c, variant);
        bindZoomableImages(slot);
        requestAnimationFrame(() => renderMilestoneChart(c, key));
      }
    });
  });
  if (overlayBtn) {
    overlayBtn.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      overlayBtn.classList.add('active');
      renderOverlayChart(c, container);
    });
  }
}

// 叠加多变体曲线（每个变体一组 3 维曲线，用透明度和虚线区分）
function renderOverlayChart(c, container) {
  const slot = container.querySelector(`#l3-content-${c.id}`);
  if (!slot) return;
  const variants = (c.l3?.variants || []).filter(v => !v.pending);
  if (variants.length < 2) {
    slot.innerHTML = '<em class="muted">至少需要 2 个已完成变体才能叠加对比</em>';
    return;
  }
  slot.innerHTML = `
    <div style="font-size:12px; color:#888; margin-bottom:10px;">📊 叠加显示 ${variants.length} 个变体的曲线（横轴用流程进度百分比对齐）</div>
    <div class="curve-chart-wrap">
      <div style="height:320px; position:relative;"><canvas id="overlay-chart-${c.id}"></canvas></div>
    </div>
  `;
  requestAnimationFrame(() => {
    const canvas = document.getElementById(`overlay-chart-${c.id}`);
    if (canvas._chart) canvas._chart.destroy();
    const datasets = [];
    const dimColors = { emotion: COLORS.emotion, expectation: COLORS.expectation, value: COLORS.value };
    const dimDash = { emotion: [], expectation: [6,4], value: [2,3] };
    variants.forEach((v, vi) => {
      ['emotion','expectation','value'].forEach(dim => {
        datasets.push({
          label: `${v.name} · ${dim}`,
          data: v.milestones.map((m, idx) => ({ x: (idx / (v.milestones.length - 1)) * 100, y: m[dim] })),
          borderColor: dimColors[dim],
          backgroundColor: dimColors[dim],
          borderDash: dimDash[dim],
          pointRadius: 2,
          borderWidth: 1.5,
          tension: 0.3,
          // 用透明度区分变体（v0 实色，v1 半透明，v2 25% 不透明）
          borderColor: dimColors[dim] + (vi === 0 ? '' : (vi === 1 ? '99' : '66'))
        });
      });
    });
    canvas._chart = new Chart(canvas, {
      type: 'line',
      data: { datasets },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: true, position: 'bottom', labels: { font:{size:10}, boxWidth:10, boxHeight:10 } } },
        scales: {
          y: { min:0, max:100, title:{display:true, text:'强度', font:{size:11}}, ticks:{font:{size:10}} },
          x: { type:'linear', min:0, max:100, title:{display:true, text:'OB 进度 (%)', font:{size:11}}, ticks:{font:{size:10}} }
        }
      }
    });
  });
}

// 通用 section 包装器：每个 layer 都用这个，自动加 chevron + 可折叠 body
function ddSection(layerBadge, title, bodyHtml) {
  return `
    <div class="dd-section">
      <div class="dd-section-title">
        <span class="layer-badge">${layerBadge}</span>${title}
        <span class="chevron" style="margin-left:auto;">▼</span>
      </div>
      <div class="dd-section-body">${bodyHtml}</div>
    </div>
  `;
}

function renderDeepDive(c) {
  const variants = c.l3?.variants || [];
  const variantSummary = variants.length > 1 ? `
    <div class="muted small" style="margin-top:6px;">
      OB 含 ${variants.length} 个变体：${variants.map(v => `${v.name}${v.pending ? '<span style="color:#b06700;"> · 待分析</span>' : ' ✓'}`).join(' / ')}
    </div>
  ` : '';
  return `
    <div class="card">
      <div style="display:flex; align-items:center; gap:16px;">
        <div class="competitor-logo" style="width:64px; height:64px;">${c.logo ? `<img src="${c.logo}">` : c.name[0]}</div>
        <div style="flex:1;">
          <h2 style="margin-bottom:2px;">${c.name}</h2>
          <div class="muted small">${c.vendor || '—'} · ${c.category} · ${c.targetMarket || '—'} · 分析于 ${c.analyzedAt || '—'}</div>
          ${variantSummary}
        </div>
      </div>
    </div>

    <div class="dd-controls">
      <button id="btn-expand-all">⤵ 全部展开</button>
      <button id="btn-collapse-all">⤴ 全部收起</button>
    </div>

    ${renderL0(c)}
    ${renderL1(c)}
    ${renderL2(c)}
    ${renderL3(c)}
    ${renderL4(c)}
    ${renderL5(c)}
    ${renderL6(c)}
  `;
}

// 让 section 支持点击标题展开/收起
function bindCollapseHandlers(container) {
  container.querySelectorAll('.dd-section-title').forEach(title => {
    title.addEventListener('click', () => {
      const section = title.closest('.dd-section');
      if (section) section.classList.toggle('collapsed');
    });
  });
  const expandBtn = container.querySelector('#btn-expand-all');
  const collapseBtn = container.querySelector('#btn-collapse-all');
  if (expandBtn) expandBtn.addEventListener('click', () => {
    container.querySelectorAll('.dd-section').forEach(s => s.classList.remove('collapsed'));
  });
  if (collapseBtn) collapseBtn.addEventListener('click', () => {
    container.querySelectorAll('.dd-section').forEach(s => s.classList.add('collapsed'));
  });
}

function renderL0(c) {
  const l0 = c.l0;
  if (!l0) return '';
  const dev = l0.developer || {};
  const status = l0.status || {};
  const reception = l0.reception || {};
  const positioning = l0.officialPositioning || {};
  const iapList = l0.iapList || [];
  const insights = l0.iapInsights || [];
  const takeaways = l0.strategicTakeaways || [];
  const privacy = l0.privacy || {};

  // IAP group 颜色映射
  const groupClass = (group) => {
    if (!group) return '';
    if (group.includes('主订阅') || group.includes('当前')) return 'group-current';
    if (group.includes('祖产') || group.includes('旧')) return 'group-legacy';
    if (group.includes('消耗')) return 'group-consumable';
    return '';
  };

  const asoScreenshots = l0.asoScreenshots || [];
  return ddSection('L0', '外部档案 / App Store 数据（三角验证）', `
    <div class="l0-hero">
      <div>
        <h3>${l0.appName || c.name}</h3>
        <div class="subtitle">${l0.appSubtitle || ''}</div>
      </div>
      <div class="l0-hero-meta">
        <span class="pill rating">⭐ ${reception.rating || '—'} · ${reception.ratingsCount || ''}</span>
        ${reception.downloads ? `<span class="pill">📥 ${reception.downloads}</span>` : ''}
        <span class="pill">v${status.currentVersion || '—'}</span>
        <span class="pill">${status.appSize || ''}</span>
        <span class="pill">${reception.languages || 0} 语言</span>
        ${l0.appStoreUrl ? `<a href="${l0.appStoreUrl}" target="_blank">App Store ↗</a>` : ''}
      </div>
    </div>

    <div class="l0-cols">
      <div class="l0-card">
        <h4>开发者 / 厂商策略</h4>
        <div class="main-text">${dev.name || '—'} <span class="muted small">· ${dev.location || ''}</span></div>
        <div class="sub-text">${dev.strategy || ''}${dev.portfolioInsight ? '<br><em>' + dev.portfolioInsight + '</em>' : ''}</div>
        ${dev.portfolio ? `
          <div class="portfolio-grid">
            ${dev.portfolio.map(p => `
              <div class="portfolio-item ${p.current ? 'current' : ''}">
                <div class="name">${p.name}${p.current ? ' ⭐' : ''}${p.launchedFirst ? ' 🔰' : ''}</div>
                <div class="desc">${p.desc}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <div class="l0-card">
        <h4>更新节奏 / 内容壁垒</h4>
        <div class="main-text">v${status.currentVersion || '—'} · ${status.lastUpdated || ''}</div>
        <div class="sub-text">
          <strong>${status.updateCadence || '—'}</strong><br>
          ${status.changelogPattern ? `📝 ${status.changelogPattern}` : ''}<br>
          ${status.contentMoatNote ? `💡 ${status.contentMoatNote}` : ''}
        </div>
        <hr style="border:none; border-top:1px solid rgba(0,0,0,0.06); margin:10px 0;">
        <h4>市场覆盖</h4>
        <div class="sub-text">${reception.marketCoverage || '—'}</div>
        <div class="small muted" style="margin-top:6px;">语言: ${(reception.languagesList || []).join(', ')}</div>
        ${privacy.attBehavior ? `<hr style="border:none; border-top:1px solid rgba(0,0,0,0.06); margin:10px 0;"><h4>ATT / 隐私</h4><div class="sub-text">${privacy.attBehavior}</div>` : ''}
      </div>
    </div>

    ${positioning.tagline ? `
      <div class="l0-card" style="margin-bottom: 12px;">
        <h4>官方定位（App Store 描述）</h4>
        <div class="main-text">"${positioning.tagline}"</div>
        ${positioning.onePager ? `<div class="sub-text" style="margin-top:6px;">${positioning.onePager}</div>` : ''}
        ${positioning.features ? `
          <div class="feature-pill-grid">
            ${positioning.features.map(f => `
              <div class="feature-pill">
                <div class="name">${f.name}</div>
                <div class="desc">${f.desc}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}
        ${positioning.crossCheck ? `<div class="sub-text" style="margin-top:10px; padding:8px 12px; background:#fff8e1; border-left:3px solid #ffa726; border-radius:4px;">📌 ${positioning.crossCheck}</div>` : ''}
      </div>
    ` : ''}

    ${iapList.length ? `
      <div class="l0-card" style="margin-bottom: 12px;">
        <h4>完整 IAP 清单（ground truth · 共 ${iapList.length} 项）</h4>
        <table class="iap-table" style="margin-top:8px;">
          <thead><tr><th style="width:35%;">商品名</th><th style="width:22%;">价格</th><th>归属 / 备注</th></tr></thead>
          <tbody>
            ${iapList.map(p => `
              <tr class="${groupClass(p.group)}">
                <td>${p.name}</td>
                <td class="price">${p.price}</td>
                <td>${p.group || ''}${p.note ? `<span class="iap-note">${p.note}</span>` : ''}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        ${insights.length ? `
          <div style="margin-top:12px;">
            <h4 style="margin-bottom:6px;">IAP 洞察</h4>
            <ul class="takeaway-list">${insights.map(i => `<li>${i}</li>`).join('')}</ul>
          </div>
        ` : ''}
      </div>
    ` : ''}

    ${asoScreenshots.length ? `
      <div class="l0-card" style="margin-bottom:12px;">
        <h4>App Store 推广截图（ASO 素材，共 ${asoScreenshots.length} 张）</h4>
        ${l0.asoMismatchInsight ? `<div class="aso-mismatch">${l0.asoMismatchInsight}</div>` : ''}
        <div class="aso-gallery">
          ${asoScreenshots.map((s, i) => `
            <div class="aso-thumb">
              <img class="zoomable" src="${s.url}" alt="ASO ${i+1}" loading="lazy">
              <div class="title">${s.title}</div>
              <div class="desc">${s.desc || ''}</div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}

    ${takeaways.length ? `
      <div class="l0-card">
        <h4>战略洞察（L0 综合）</h4>
        <ul class="takeaway-list">${takeaways.map(t => `<li>${t}</li>`).join('')}</ul>
      </div>
    ` : ''}
  `);
}

function renderL1(c) {
  const l1 = c.l1 || {};
  return ddSection('L1', '基础档案', `
    <div class="l1-grid">
      <div class="l1-cell"><div class="label">商业模式</div><div class="value">${l1.businessModel || '—'}</div></div>
      <div class="l1-cell"><div class="label">Free Trial</div><div class="value">${l1.freeTrial ? '有' : '无'}</div></div>
      <div class="l1-cell"><div class="label">OB 总屏数</div><div class="value">${l1.totalScreens || '—'}</div></div>
      <div class="l1-cell" style="grid-column: span 2;">
        <div class="label">定价方案</div>
        <div>${(l1.pricing||[]).map(p => `
          <span class="pricing-tag ${p.default ? 'default' : ''}">
            ${p.plan} · ${p.price}
            ${p.perWeek ? '（≈ ' + p.perWeek + '）' : ''}
            ${p.badge ? '<span class="savings">' + p.badge + '</span>' : ''}
            ${p.anchor ? '<span class="savings" style="background:#cfd8dc;color:#37474f;">锚价</span>' : ''}
          </span>
        `).join('')}</div>
      </div>
      <div class="l1-cell" style="grid-column: 1 / -1;">
        <div class="label">目标用户画像（三角验证）</div>
        <div class="value">${l1.targetUserProfile || '—'}</div>
        <ul>
          ${(l1.profileSignals||[]).map(s => `<li>${s}</li>`).join('')}
        </ul>
      </div>
    </div>
  `);
}

function renderL2(c) {
  const l2 = c.l2 || {};
  const bc = l2.beliefChain || {};
  return ddSection('L2', '核心信仰链 + 反对意见', `
    <div class="belief-chain">
      <div class="belief-from-to">
        <div class="belief-state belief-from"><strong>From:</strong><br>${bc.from || '—'}</div>
        <div class="belief-arrow">→</div>
        <div class="belief-state belief-to"><strong>To:</strong><br>${bc.to || '—'}</div>
      </div>
      <div class="belief-narrative">${bc.narrative || ''}</div>
    </div>

    <h4 style="margin-top:16px; margin-bottom:8px;">反对意见处理矩阵</h4>
    <div class="card" style="padding:0;">
      <table class="objections-table">
        <thead><tr>
          <th style="width:130px;">反对意见</th>
          <th>用户内心 OS</th>
          <th>OB 回应方式</th>
          <th style="width:120px;">处理位置</th>
          <th style="width:80px;">力度</th>
        </tr></thead>
        <tbody>
          ${(l2.objections||[]).map(o => `
            <tr>
              <td><strong>${o.name}</strong></td>
              <td class="muted">"${o.userVoice}"</td>
              <td>${o.handling}${o.note ? '<br><em class="small" style="color:#5145CD;">→ ' + o.note + '</em>' : ''}</td>
              <td class="small">${(o.handledOn||[]).join(', ')}</td>
              <td><span class="strength-badge strength-${o.strength}">${o.strength === 'high' ? '强' : o.strength === 'medium' ? '中' : '弱'}</span></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>

    ${l2.unhandledObjections && l2.unhandledObjections.length ? `
      <div class="unhandled-section">
        <h4>未被处理的反对意见（弱点 / 机会点）</h4>
        <ul>${l2.unhandledObjections.map(u => `<li>${u}</li>`).join('')}</ul>
      </div>
    ` : ''}
  `);
}

function renderL3(c) {
  // 支持 variants 结构（新）和 平铺 milestones（旧，向后兼容）
  let variants = c.l3?.variants;
  if (!variants && c.l3?.milestones) {
    variants = [{ key: 'default', name: '主流程', milestones: c.l3.milestones, overview: c.l3.overview }];
  }
  variants = variants || [];
  const completeVariants = variants.filter(v => !v.pending);
  if (!completeVariants.length) return ddSection('L3', '三板斧逐屏打分', '<em class="muted">暂无变体分析数据</em>');

  // 默认显示第一个完整变体
  const activeIdx = 0;
  return ddSection('L3', `三板斧逐屏打分（共 ${variants.length} 个变体）`, `
    ${variants.length > 1 ? `
      <div class="variant-tabs">
        ${variants.map((v, i) => `
          <button class="variant-tab ${v.pending ? 'pending' : ''} ${!v.pending && i === completeVariants.findIndex(cv => cv.key === v.key) && i === activeIdx ? 'active' : ''}"
                  data-variant-key="${v.key}"
                  ${v.pending ? 'disabled' : ''}>
            ${v.name}${v.pending ? ' · 待分析' : ''}
          </button>
        `).join('')}
        <button class="variant-tab overlay-toggle" data-action="overlay">
          📊 叠加全部变体曲线
        </button>
      </div>
    ` : ''}
    <div id="l3-content-${c.id}">
      ${renderL3Variant(c, completeVariants[0])}
    </div>
  `);
}

// 单个变体的 L3 内容（综述 + 曲线 + 里程碑列表）
function renderL3Variant(c, variant) {
  if (!variant) return '<em class="muted">未选择变体</em>';
  if (variant.pending) return `<div style="padding:24px; text-align:center; color:#888;">${variant.pendingNote || '该变体暂未分析'}</div>`;
  const ov = variant.overview;
  const ms = variant.milestones || [];
  const overviewHtml = ov ? `
    <div class="l3-overview-grid">
      <div class="dim-card emotion-card">
        <div class="dim-title">情绪 Emotion</div>
        <div class="shape">${ov.emotionPattern?.shape || ''}</div>
        ${ov.emotionPattern?.peaks ? `<div class="keypoints"><b>峰值</b>${ov.emotionPattern.peaks.join(' / ')}</div>` : ''}
        ${ov.emotionPattern?.valleys ? `<div class="keypoints"><b>低谷</b>${ov.emotionPattern.valleys.join(' / ')}</div>` : ''}
        <div class="summary">${ov.emotionPattern?.summary || ''}</div>
      </div>
      <div class="dim-card expectation-card">
        <div class="dim-title">预期 Expectation</div>
        <div class="shape">${ov.expectationPattern?.shape || ''}</div>
        ${ov.expectationPattern?.climb ? `<div class="keypoints"><b>阶梯</b>${ov.expectationPattern.climb.join(' / ')}</div>` : ''}
        <div class="summary">${ov.expectationPattern?.summary || ''}</div>
      </div>
      <div class="dim-card value-card">
        <div class="dim-title">价值感知 Value</div>
        <div class="shape">${ov.valuePattern?.shape || ''}</div>
        ${ov.valuePattern?.escalation ? `<div class="keypoints"><b>递进</b>${ov.valuePattern.escalation.join(' / ')}</div>` : ''}
        <div class="summary">${ov.valuePattern?.summary || ''}</div>
      </div>
    </div>
    ${ov.keyDesign ? `<div class="l3-keydesign">${ov.keyDesign}</div>` : ''}
  ` : '';

  return `
    <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:10px;">
      <div style="font-size:12px; color:#888;">📍 变体：<strong style="color:#5145CD;">${variant.name}</strong>${variant.desc ? ' — ' + variant.desc : ''} · 共 ${ms.length} 个里程碑屏</div>
      ${variant.videoUrl ? `
        <button class="video-play-btn" data-video="${variant.videoUrl}" data-title="${variant.name} 完整 OB 录屏 (${variant.videoDuration || '?'}s)">
          ▶️ 观看完整 OB 录屏
        </button>
      ` : ''}
    </div>
    ${overviewHtml}
    <div class="curve-chart-wrap">
      <div class="curve-legend">
        <div class="curve-legend-item"><span class="curve-legend-dot" style="background:${COLORS.emotion}"></span>情绪 Emotion</div>
        <div class="curve-legend-item"><span class="curve-legend-dot" style="background:${COLORS.expectation}"></span>预期 Expectation</div>
        <div class="curve-legend-item"><span class="curve-legend-dot" style="background:${COLORS.value}"></span>价值感知 Value</div>
        <div class="curve-legend-item" style="margin-left:auto; color:#5145CD;">💡 点击图表上任意位置 → 跳转到对应里程碑屏</div>
      </div>
      <div style="height:300px; position:relative;"><canvas id="milestone-chart-${c.id}" role="img" aria-label="三板斧曲线"></canvas></div>
    </div>

    <div class="milestone-list">
      ${ms.map(m => {
        // 兼容：screenshots 数组（新）或 screenshot 单字段（旧）
        const shots = m.screenshots && m.screenshots.length ? m.screenshots : (m.screenshot ? [m.screenshot] : []);
        const primary = m.primaryScreenshot || shots[0];
        const galleryJson = JSON.stringify(shots).replace(/"/g, '&quot;');
        const startIdx = Math.max(0, shots.indexOf(primary));
        return `
        <div class="milestone-row" id="ms-${c.id}-${m.idx}" data-idx="${m.idx}">
          <div class="milestone-screenshot-block" data-gallery="${galleryJson}" data-current="${startIdx}">
            <div class="milestone-screenshot">
              ${shots.length > 1 ? `<button class="shot-nav prev" data-dir="-1" aria-label="上一张">‹</button>` : ''}
              <img class="zoomable primary-shot" src="${primary}" alt="${m.label}" loading="lazy">
              ${shots.length > 1 ? `<button class="shot-nav next" data-dir="1" aria-label="下一张">›</button>` : ''}
              ${shots.length > 1 ? `<span class="shot-counter">${startIdx + 1}/${shots.length}</span>` : ''}
            </div>
            ${shots.length > 1 ? `
              <div class="milestone-thumbs">
                <div class="thumbs-count">📸 ${shots.length} 张</div>
                <div class="thumbs-strip">
                  ${shots.map((s, i) => `<img class="thumb zoomable" src="${s}" data-thumb-idx="${i}" alt="" loading="lazy">`).join('')}
                </div>
              </div>
            ` : ''}
          </div>
          <div class="milestone-meta">
            <div class="label-num">${m.idx}</div>
            <div class="label-name">${m.label}</div>
            <div class="intent">${m.intent}</div>
            ${m.text ? `<div class="text">"${m.text}"</div>` : ''}
            <div class="tags">${(m.tags||[]).map(t => `<span class="tag-chip">${t}</span>`).join('')}</div>
          </div>
          <div class="milestone-scores">
            ${buildScoreBar('情绪', m.emotion, 'emotion')}
            ${buildScoreBar('预期', m.expectation, 'expectation')}
            ${buildScoreBar('价值', m.value, 'value')}
          </div>
        </div>
      `;
      }).join('')}
    </div>
  `;
}

function buildScoreBar(label, score, kind) {
  return `
    <div class="score-bar">
      <span class="score-label">${label}</span>
      <div class="score-track"><div class="score-fill ${kind}-fill" style="width:${score}%"></div></div>
      <span class="score-num ${kind}-text">${score}</span>
    </div>
  `;
}

function renderMilestoneChart(c, variantKey) {
  // 找到要渲染的变体
  const variants = c.l3?.variants || (c.l3?.milestones ? [{ key: 'default', milestones: c.l3.milestones }] : []);
  let variant = variantKey ? variants.find(v => v.key === variantKey) : variants.find(v => !v.pending);
  if (!variant || variant.pending) return;
  const ms = variant.milestones;
  const canvas = document.getElementById(`milestone-chart-${c.id}`);
  if (!canvas || !ms || !ms.length) return;
  if (canvas._chart) canvas._chart.destroy();
  canvas._chart = new Chart(canvas, {
    type: 'line',
    data: {
      labels: ms.map(m => `${m.idx}.${m.label}`),
      datasets: [
        makeLineDataset('情绪', ms.map(m => m.emotion), COLORS.emotion, 'circle'),
        makeLineDataset('预期', ms.map(m => m.expectation), COLORS.expectation, 'rect', [6,4]),
        makeLineDataset('价值', ms.map(m => m.value), COLORS.value, 'triangle', [2,3])
      ]
    },
    options: {
      ...chartOptions(),
      onClick: (evt, els, chart) => {
        // 优先取点击的数据点；如果点击的是空白处，根据 x 像素位置就近匹配
        let idx = -1;
        if (els && els.length > 0) {
          idx = els[0].index;
        } else {
          const xScale = chart.scales.x;
          const canvasX = evt.x;
          const v = xScale.getValueForPixel(canvasX);
          idx = Math.round(v);
        }
        if (idx >= 0 && idx < ms.length) {
          jumpToMilestone(c.id, ms[idx].idx);
        }
      },
      onHover: (evt, els) => {
        evt.native.target.style.cursor = els.length ? 'pointer' : 'default';
      }
    }
  });
}

function jumpToMilestone(competitorId, milestoneIdx) {
  const target = document.getElementById(`ms-${competitorId}-${milestoneIdx}`);
  if (!target) return;
  // 如果该 section 被折叠了，先展开
  const section = target.closest('.dd-section');
  if (section && section.classList.contains('collapsed')) {
    section.classList.remove('collapsed');
  }
  setTimeout(() => {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target.classList.add('flash');
    setTimeout(() => target.classList.remove('flash'), 1500);
  }, 50);
}

function makeLineDataset(label, data, color, pointStyle, dash) {
  return {
    label, data,
    borderColor: color, backgroundColor: color,
    pointStyle, pointRadius: 4, pointHoverRadius: 6,
    borderWidth: 2, borderDash: dash || [], tension: 0.35
  };
}

function chartOptions() {
  return {
    responsive: true, maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: { legend: { display: false } },
    scales: {
      y: { min:0, max:100,
        ticks: { stepSize:20, font:{size:11}, color:'#888' },
        grid: { color:'rgba(127,127,127,0.1)' }
      },
      x: { ticks: { font:{size:10}, color:'#888', maxRotation:60, minRotation:30, autoSkip:false },
        grid: { color:'rgba(127,127,127,0.06)' } }
    }
  };
}

function renderL4(c) {
  const l4 = c.l4 || {};
  const rows = [
    ['入场方式', l4.entry],
    ['Magic Moment 位置', l4.magicMomentScreenIdx ? `第 ${l4.magicMomentScreenIdx} 屏（${l4.magicMomentTiming || ''}）` : '—'],
    ['社会证明类型', (l4.socialProofTypes||[]).join(' / ')],
    ['个性化采集', `${l4.personalizationCollection || 0} 道问卷`],
    ['个性化展示', l4.personalizationDisplay ? '有' : '无'],
    ['Paywall 类型', l4.paywallType],
    ['价格档数', l4.pricingTiers],
    ['Free Trial', l4.freeTrial ? '有' : '无'],
    ['默认选中方案', l4.defaultPlan],
    ['关闭挽留', l4.closeRetention],
    ['Restore 位置', l4.restoreLocation],
    ['CONTINUE 点击次数', l4.continueClicks],
    ['沉没成本设计', l4.sunkCostDesign ? '有（每步 CONTINUE 累积）' : '无'],
    ['ATT 弹窗时机', l4.attDialog || '—']
  ];
  return ddSection('L4', '设计模式 checklist', `
    <div class="l4-checklist">
      ${rows.map(([k,v]) => `
        <div class="checklist-item">
          <div class="label">${k}</div>
          <div class="value">${v || '—'}</div>
        </div>
      `).join('')}
    </div>
  `);
}

function renderL5(c) {
  const l5 = c.l5 || {};
  const versions = l5.versions || [];

  // 共享字段渲染（所有版本都用同一套）
  const sharedBlock = `
    <div class="paywall-shared">
      <div class="paywall-row">
        <div class="label">主标 / 副标（共享）</div>
        <div><strong>${l5.title || ''}</strong></div>
        <div class="small">${l5.subtitle || ''}</div>
      </div>
      <div class="paywall-row">
        <div class="label">CTA 文案 / 默认方案 / 颗粒度 / 锚定（共享）</div>
        <div class="small">CTA：<strong style="color:${COLORS.primary};">"${l5.ctaText || '—'}"</strong>（${l5.ctaDesign || ''}）</div>
        <div class="small">默认选中：<strong>${l5.defaultSelectedPlan || '—'}</strong></div>
        <div class="small">价格颗粒度：${l5.priceGranularity || '—'}</div>
        <div class="small">锚定策略：${l5.anchorStrategy || '—'}</div>
      </div>
      <div class="paywall-row">
        <div class="label">合规细节 / 数学验证</div>
        <div class="small">${l5.legalDisclaimer || '—'}</div>
        ${l5.mathCheck ? `<div class="small muted" style="margin-top:4px;">📐 ${l5.mathCheck}</div>` : ''}
      </div>
      ${l5.iapMapping ? `<div class="paywall-row"><div class="label">IAP 映射</div><div class="small muted">${l5.iapMapping}</div></div>` : ''}
    </div>
  `;

  // 关键洞察横条
  const insightBlock = l5.crossVersionInsight ? `
    <div class="paywall-insight">${l5.crossVersionInsight}</div>
  ` : '';

  // 多版本渲染
  let versionsBlock;
  if (versions.length === 0) {
    versionsBlock = '<em class="muted">无 Paywall 版本数据</em>';
  } else {
    versionsBlock = `
      <div class="paywall-versions">
        <div class="paywall-version-tabs">
          ${versions.map((v, i) => `
            <button class="paywall-version-tab ${i === 0 ? 'active' : ''}" data-version-idx="${i}">
              ${v.name}
              <span class="applies-to">${v.appliesTo}</span>
            </button>
          `).join('')}
        </div>
        <div class="paywall-version-content">
          ${versions.map((v, i) => renderPaywallVersion(v, i)).join('')}
        </div>
      </div>
    `;
  }

  return ddSection('L5', 'Paywall 深拆（多版本）', `
    ${insightBlock}
    ${versionsBlock}
    ${sharedBlock}
  `);
}

function renderPaywallVersion(v, idx) {
  const shots = v.screenshots && v.screenshots.length ? v.screenshots : (v.primaryScreenshot ? [v.primaryScreenshot] : []);
  const primary = v.primaryScreenshot || shots[0];
  const galleryJson = JSON.stringify(shots).replace(/"/g, '&quot;');
  return `
    <div class="paywall-version-panel ${idx === 0 ? 'active' : ''}" data-version-idx="${idx}">
      <div class="paywall-grid">
        <div class="milestone-screenshot-block" data-gallery="${galleryJson}" data-current="0">
          <div class="milestone-screenshot">
            ${shots.length > 1 ? `<button class="shot-nav prev" data-dir="-1" aria-label="上一张">‹</button>` : ''}
            ${primary ? `<img class="zoomable primary-shot" src="${primary}" alt="${v.name}">` : '<div class="muted">无截图</div>'}
            ${shots.length > 1 ? `<button class="shot-nav next" data-dir="1" aria-label="下一张">›</button>` : ''}
            ${shots.length > 1 ? `<span class="shot-counter">1/${shots.length}</span>` : ''}
          </div>
          ${shots.length > 1 ? `
            <div class="milestone-thumbs">
              <div class="thumbs-count">📸 ${shots.length} 张</div>
              <div class="thumbs-strip">
                ${shots.map((s, i) => `<img class="thumb zoomable" src="${s}" data-thumb-idx="${i}" alt="" loading="lazy">`).join('')}
              </div>
            </div>
          ` : ''}
        </div>
        <div class="paywall-details">
          <div class="paywall-row">
            <div class="label">Hero 区域类型</div>
            <div><strong>${v.heroType || '—'}</strong></div>
            <div class="small muted">${v.heroDescription || ''}</div>
          </div>
          <div class="paywall-row">
            <div class="label">权益清单（共 ${(v.benefits||[]).length} 条，按顺序）</div>
            <ul class="benefits-list">
              ${(v.benefits||[]).map(b => `<li>${b.text}${b.note ? `<span class="note">${b.note}</span>` : ''}</li>`).join('')}
            </ul>
          </div>
          <div class="paywall-row">
            <div class="label">适用变体</div>
            <div class="small"><strong style="color:${COLORS.primary};">${v.appliesTo || '—'}</strong></div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderL6(c) {
  const l6 = c.l6 || {};
  return ddSection('L6', '3 个关键洞察', `
    <div class="insights-grid">
      <div class="insight-card insight-innovation">
        <div class="label">💡 创新点</div>
        <div class="body">${l6.innovation || '—'}</div>
      </div>
      <div class="insight-card insight-contrarian">
        <div class="label">🔀 反常规设计</div>
        <div class="body">${l6.contrarian || '—'}</div>
      </div>
      <div class="insight-card insight-weakness">
        <div class="label">⚠️ 明显弱点</div>
        <div class="body">${l6.weakness || '—'}</div>
      </div>
    </div>
  `);
}

/* ───────────────── Tab 3: 跨竞品对比 ───────────────── */
function renderCompareSelector() {
  const sel = document.getElementById('compare-selector');
  sel.innerHTML = '<strong style="font-size:13px; margin-right:8px;">选择竞品：</strong>';
  window.COMPETITORS.forEach(c => {
    const wrap = document.createElement('label');
    const disabled = c.status !== 'complete';
    if (disabled) wrap.classList.add('disabled');
    wrap.innerHTML = `<input type="checkbox" value="${c.id}" ${disabled ? 'disabled' : 'checked'}> ${c.name}`;
    wrap.querySelector('input').addEventListener('change', renderCompareCharts);
    sel.appendChild(wrap);
  });
  // 初次渲染
  renderCompareCharts();
}

// 取竞品的首个完整变体的 milestones（用于跨竞品对比）
function getDefaultMilestones(c) {
  if (c.l3?.variants) {
    const v = c.l3.variants.find(v => !v.pending && v.milestones);
    return v ? { milestones: v.milestones, variantName: v.name } : null;
  }
  if (c.l3?.milestones) return { milestones: c.l3.milestones, variantName: null };
  return null;
}

function renderCompareCharts() {
  const selected = Array.from(document.querySelectorAll('#compare-selector input:checked'))
    .map(i => window.COMPETITORS.find(c => c.id === i.value))
    .map(c => ({ c, data: getDefaultMilestones(c) }))
    .filter(x => x.c && x.data);

  ['emotion','expectation','value'].forEach(dim => {
    const canvas = document.getElementById(`compare-${dim}`);
    if (canvas._chart) canvas._chart.destroy();
    if (!selected.length) return;
    const datasets = selected.map(({ c, data }, i) => ({
      label: c.name + (data.variantName ? ` · ${data.variantName}` : ''),
      data: data.milestones.map((m, idx) => ({
        x: (idx / (data.milestones.length - 1)) * 100,  // 归一化到 0-100
        y: m[dim]
      })),
      borderColor: COMPETITOR_PALETTE[i % COMPETITOR_PALETTE.length],
      backgroundColor: COMPETITOR_PALETTE[i % COMPETITOR_PALETTE.length],
      pointStyle: ['circle','rect','triangle','rectRot'][i % 4],
      pointRadius: 4, pointHoverRadius: 6,
      borderWidth: 2, tension: 0.3
    }));
    canvas._chart = new Chart(canvas, {
      type: 'line',
      data: { datasets },
      options: {
        responsive: true, maintainAspectRatio: false,
        interaction: { mode: 'nearest', intersect: false },
        plugins: { legend: { display: true, position: 'bottom', labels: { font:{size:11}, boxWidth:10, boxHeight:10 } } },
        scales: {
          y: { min:0, max:100, title:{display:true, text:'强度', font:{size:11}}, ticks:{font:{size:10}}, grid:{color:'rgba(127,127,127,0.1)'} },
          x: { type:'linear', min:0, max:100, title:{display:true, text:'OB 流程进度 (%)', font:{size:11}}, ticks:{font:{size:10}}, grid:{color:'rgba(127,127,127,0.06)'} }
        }
      }
    });
  });

  renderCompareTable(selected);
}

function renderCompareTable(selected) {
  const wrap = document.getElementById('compare-table-wrap');
  if (!selected.length) { wrap.innerHTML = '<em class="muted">请至少勾选一个竞品</em>'; return; }
  // selected 是 {c, data} 的数组；提取 c 用于字段渲染
  const cs = selected.map(s => s.c);
  const fields = [
    ['品类', c => c.category],
    ['目标市场', c => c.targetMarket || '—'],
    ['商业模式', c => c.l1?.businessModel || '—'],
    ['OB 总屏数', c => c.l1?.totalScreens],
    ['Free Trial', c => c.l1?.freeTrial ? '有' : '无'],
    ['Paywall 类型', c => c.l4?.paywallType || '—'],
    ['价格档数', c => c.l4?.pricingTiers],
    ['默认方案', c => c.l4?.defaultPlan || '—'],
    ['Magic Moment 位置', c => c.l4?.magicMomentScreenIdx ? `第 ${c.l4.magicMomentScreenIdx} 屏` : '—'],
    ['个性化问卷数', c => c.l4?.personalizationCollection],
    ['CONTINUE 次数', c => c.l4?.continueClicks],
    ['信仰链', c => `${c.l2?.beliefChain?.from || '—'} → ${c.l2?.beliefChain?.to || '—'}`]
  ];
  const html = `
    <table class="anchor-table">
      <thead><tr><th>维度</th>${cs.map(c => `<th>${c.name}</th>`).join('')}</tr></thead>
      <tbody>
        ${fields.map(([k, fn]) => `
          <tr><td><strong>${k}</strong></td>${cs.map(c => `<td>${fn(c) ?? '—'}</td>`).join('')}</tr>
        `).join('')}
      </tbody>
    </table>
  `;
  wrap.innerHTML = html;
}

/* ───────────────── Tab 4: 设计模式库 ───────────────── */
function renderPatterns() {
  // 统计每个 tag 在所有竞品里出现的次数 + 位置（含所有变体）
  const usage = {}; // tag -> [{competitorName, variantName, milestoneLabel, milestoneIdx}]
  window.COMPETITORS.forEach(c => {
    if (c.status !== 'complete' || !c.l3) return;
    // 兼容旧结构（milestones 平铺）和新结构（variants 数组）
    const variantsList = c.l3.variants || (c.l3.milestones ? [{ key:'default', name:'', milestones: c.l3.milestones }] : []);
    variantsList.forEach(v => {
      if (v.pending || !v.milestones) return;
      v.milestones.forEach(m => {
        (m.tags || []).forEach(t => {
          if (!usage[t]) usage[t] = [];
          usage[t].push({
            competitor: c.name + (v.name && c.l3.variants?.length > 1 ? ` · ${v.name}` : ''),
            competitorId: c.id,
            label: m.label,
            idx: m.idx
          });
        });
      });
    });
  });

  // 按 category 分组
  const grouped = {};
  Object.entries(window.TAG_LIBRARY).forEach(([tag, meta]) => {
    if (!grouped[meta.category]) grouped[meta.category] = [];
    grouped[meta.category].push({ tag, ...meta, frequency: (usage[tag] || []).length });
  });

  const grid = document.getElementById('patterns-grid');
  grid.innerHTML = '';
  Object.entries(grouped).forEach(([cat, tags]) => {
    tags.sort((a, b) => b.frequency - a.frequency);
    const totalFreq = tags.reduce((s, t) => s + t.frequency, 0);
    const card = document.createElement('div');
    card.className = 'tag-category-card';
    card.innerHTML = `
      <h3>${cat} <span class="count">${tags.length} 个 tag · ${totalFreq} 次出现</span></h3>
      <div class="tag-list">
        ${tags.map(t => `
          <div class="tag-row" data-tag="${t.tag}">
            <span class="tag-name">${t.tag}</span>
            <span class="tag-desc">${t.desc}</span>
            <span class="tag-frequency">${t.frequency}</span>
          </div>
        `).join('')}
      </div>
    `;
    grid.appendChild(card);
  });

  // 点击 tag 显示详情
  grid.querySelectorAll('.tag-row').forEach(row => {
    row.addEventListener('click', () => showTagDetail(row.dataset.tag, usage));
  });
}

function showTagDetail(tag, usage) {
  const meta = window.TAG_LIBRARY[tag];
  const occurrences = usage[tag] || [];
  const overlay = document.getElementById('tag-detail-overlay');
  const content = document.getElementById('tag-detail-content');
  content.innerHTML = `
    <button class="close-btn" onclick="document.getElementById('tag-detail-overlay').classList.remove('show')">×</button>
    <h3><span class="tag-name">${tag}</span></h3>
    <p style="font-size:13px; color:#666; margin-bottom:8px;">分类：${meta.category}</p>
    <p style="font-size:14px; margin-bottom:16px;">${meta.desc}</p>
    <h4>出现于（${occurrences.length} 次）</h4>
    ${occurrences.length ? `
      <table class="anchor-table">
        <thead><tr><th>竞品</th><th>第 N 屏</th><th>屏名</th></tr></thead>
        <tbody>${occurrences.map(o => `<tr><td><strong>${o.competitor}</strong></td><td>${o.idx}</td><td>${o.label}</td></tr>`).join('')}</tbody>
      </table>
    ` : '<em class="muted">暂无竞品使用此模式</em>'}
  `;
  overlay.classList.add('show');
}

function initTagDetailOverlay() {
  document.getElementById('tag-detail-overlay').addEventListener('click', e => {
    if (e.target.id === 'tag-detail-overlay') {
      e.currentTarget.classList.remove('show');
    }
  });
}

/* ───────────────── Tab 5: 方法论 锚点表 ───────────────── */
function renderMethodologyAnchors() {
  const dims = ['emotion','expectation','value'];
  dims.forEach(dim => {
    const tbody = document.getElementById(`anchor-${dim}`);
    if (!tbody) return;
    tbody.innerHTML = `
      <tr><th style="width:80px;">区间</th><th style="width:100px;">定性标签</th><th>典型示例</th></tr>
      ${(window.SCORING_ANCHORS[dim] || []).map(a => `
        <tr>
          <td class="range">${a.range}</td>
          <td><strong>${a.label}</strong></td>
          <td>${a.example}</td>
        </tr>
      `).join('')}
    `;
  });
}

/* ───────────────── 图片放大 modal（支持组内左右切换） ───────────────── */
let overlayState = { gallery: [], idx: 0 };

function initImageOverlay() {
  const overlay = document.getElementById('image-overlay');
  const closeBtn = document.getElementById('overlay-close');
  const prevBtn = document.getElementById('overlay-prev');
  const nextBtn = document.getElementById('overlay-next');

  closeBtn.addEventListener('click', closeImageOverlay);
  prevBtn.addEventListener('click', () => navOverlay(-1));
  nextBtn.addEventListener('click', () => navOverlay(1));

  // 点击空白处关闭（但不响应按钮/图片本身的点击）
  overlay.addEventListener('click', e => {
    if (e.target === overlay || e.target.id === 'image-overlay-img') closeImageOverlay();
  });

  // 键盘
  document.addEventListener('keydown', e => {
    if (!overlay.classList.contains('show')) return;
    if (e.key === 'ArrowLeft')  { e.preventDefault(); navOverlay(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); navOverlay(1); }
    if (e.key === 'Escape')     { e.preventDefault(); closeImageOverlay(); }
  });
}

function openImageOverlay(gallery, startIdx) {
  if (!Array.isArray(gallery)) gallery = [gallery];
  overlayState = { gallery, idx: Math.max(0, Math.min(startIdx || 0, gallery.length - 1)) };
  renderOverlay();
  document.getElementById('image-overlay').classList.add('show');
}

function closeImageOverlay() {
  document.getElementById('image-overlay').classList.remove('show');
}

function navOverlay(dir) {
  const { gallery, idx } = overlayState;
  if (!gallery.length) return;
  overlayState.idx = (idx + dir + gallery.length) % gallery.length;
  renderOverlay();
}

function renderOverlay() {
  const { gallery, idx } = overlayState;
  document.getElementById('image-overlay-img').src = gallery[idx] || '';
  const counter = document.getElementById('overlay-counter');
  const prev = document.getElementById('overlay-prev');
  const next = document.getElementById('overlay-next');
  if (gallery.length > 1) {
    counter.style.display = 'block';
    counter.textContent = `${idx + 1} / ${gallery.length}`;
    prev.style.display = 'flex';
    next.style.display = 'flex';
  } else {
    counter.style.display = 'none';
    prev.style.display = 'none';
    next.style.display = 'none';
  }
}
