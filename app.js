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
  div.innerHTML = `
    <div class="competitor-card-status status-complete">已完成</div>
    <div class="competitor-card-header">
      <div class="competitor-logo">${c.logo ? `<img src="${c.logo}" alt="${c.name}">` : c.name[0]}</div>
      <div>
        <div class="competitor-card-title">${c.name}</div>
        <div class="competitor-card-vendor">${c.vendor || '—'}</div>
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
  container.querySelectorAll('img.zoomable').forEach(img => {
    img.addEventListener('click', () => openImageOverlay(img.src));
  });
}

function renderDeepDive(c) {
  return `
    <div class="card">
      <div style="display:flex; align-items:center; gap:16px;">
        <div class="competitor-logo" style="width:64px; height:64px;">${c.logo ? `<img src="${c.logo}">` : c.name[0]}</div>
        <div>
          <h2 style="margin-bottom:2px;">${c.name}</h2>
          <div class="muted small">${c.vendor || '—'} · ${c.category} · ${c.targetMarket || '—'} · 分析于 ${c.analyzedAt || '—'}</div>
        </div>
      </div>
    </div>

    ${renderL1(c)}
    ${renderL2(c)}
    ${renderL3(c)}
    ${renderL4(c)}
    ${renderL5(c)}
    ${renderL6(c)}
  `;
}

function renderL1(c) {
  const l1 = c.l1 || {};
  return `
  <div class="dd-section">
    <div class="dd-section-title"><span class="layer-badge">L1</span>基础档案</div>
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
  </div>
  `;
}

function renderL2(c) {
  const l2 = c.l2 || {};
  const bc = l2.beliefChain || {};
  return `
  <div class="dd-section">
    <div class="dd-section-title"><span class="layer-badge">L2</span>核心信仰链 + 反对意见</div>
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
  </div>
  `;
}

function renderL3(c) {
  const ms = (c.l3 && c.l3.milestones) || [];
  return `
  <div class="dd-section">
    <div class="dd-section-title"><span class="layer-badge">L3</span>三板斧逐屏打分（共 ${ms.length} 个里程碑屏）</div>

    <div class="curve-chart-wrap">
      <div class="curve-legend">
        <div class="curve-legend-item"><span class="curve-legend-dot" style="background:${COLORS.emotion}"></span>情绪 Emotion</div>
        <div class="curve-legend-item"><span class="curve-legend-dot" style="background:${COLORS.expectation}"></span>预期 Expectation</div>
        <div class="curve-legend-item"><span class="curve-legend-dot" style="background:${COLORS.value}"></span>价值感知 Value</div>
      </div>
      <div style="height:300px; position:relative;"><canvas id="milestone-chart-${c.id}" role="img" aria-label="三板斧曲线"></canvas></div>
    </div>

    <div class="milestone-list">
      ${ms.map(m => `
        <div class="milestone-row">
          <div class="milestone-screenshot">
            <img class="zoomable" src="${m.screenshot}" alt="${m.label}" loading="lazy">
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
      `).join('')}
    </div>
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

function renderMilestoneChart(c) {
  const ms = c.l3.milestones;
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
    options: chartOptions()
  });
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
  return `
  <div class="dd-section">
    <div class="dd-section-title"><span class="layer-badge">L4</span>设计模式 checklist</div>
    <div class="l4-checklist">
      ${rows.map(([k,v]) => `
        <div class="checklist-item">
          <div class="label">${k}</div>
          <div class="value">${v || '—'}</div>
        </div>
      `).join('')}
    </div>
  </div>
  `;
}

function renderL5(c) {
  const l5 = c.l5 || {};
  return `
  <div class="dd-section">
    <div class="dd-section-title"><span class="layer-badge">L5</span>Paywall 深拆</div>
    <div class="paywall-grid">
      <div class="paywall-screenshot">
        ${l5.paywallScreenshot ? `<img class="zoomable" src="${l5.paywallScreenshot}" alt="paywall">` : '<div class="muted">无截图</div>'}
      </div>
      <div class="paywall-details">
        <div class="paywall-row">
          <div class="label">Hero 区域类型</div>
          <div><strong>${l5.heroType || '—'}</strong></div>
          <div class="small muted">${l5.heroDescription || ''}</div>
        </div>
        <div class="paywall-row">
          <div class="label">主标 / 副标</div>
          <div><strong>${l5.title || ''}</strong></div>
          <div class="small">${l5.subtitle || ''}</div>
        </div>
        <div class="paywall-row">
          <div class="label">权益清单（共 ${(l5.benefits||[]).length} 条）</div>
          <ul class="benefits-list">
            ${(l5.benefits||[]).map(b => `<li>${b.text}${b.note ? `<span class="note">${b.note}</span>` : ''}</li>`).join('')}
          </ul>
        </div>
        <div class="paywall-row">
          <div class="label">默认选中 / 价格颗粒度 / 锚定策略</div>
          <div class="small">默认：<strong>${l5.defaultSelectedPlan || '—'}</strong></div>
          <div class="small">颗粒度：${l5.priceGranularity || '—'}</div>
          <div class="small">锚定：${l5.anchorStrategy || '—'}</div>
        </div>
        <div class="paywall-row">
          <div class="label">CTA 文案</div>
          <div><strong style="color:${COLORS.primary};">"${l5.ctaText || '—'}"</strong></div>
          <div class="small muted">${l5.ctaDesign || ''}</div>
        </div>
        <div class="paywall-row">
          <div class="label">合规细节</div>
          <div class="small">${l5.legalDisclaimer || '—'}</div>
          ${l5.mathCheck ? `<div class="small muted" style="margin-top:4px;">📐 ${l5.mathCheck}</div>` : ''}
        </div>
      </div>
    </div>
  </div>
  `;
}

function renderL6(c) {
  const l6 = c.l6 || {};
  return `
  <div class="dd-section">
    <div class="dd-section-title"><span class="layer-badge">L6</span>3 个关键洞察</div>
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
  </div>
  `;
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

function renderCompareCharts() {
  const selected = Array.from(document.querySelectorAll('#compare-selector input:checked'))
    .map(i => window.COMPETITORS.find(c => c.id === i.value))
    .filter(c => c && c.l3 && c.l3.milestones);

  ['emotion','expectation','value'].forEach(dim => {
    const canvas = document.getElementById(`compare-${dim}`);
    if (canvas._chart) canvas._chart.destroy();
    if (!selected.length) return;
    const datasets = selected.map((c, i) => ({
      label: c.name,
      data: c.l3.milestones.map((m, idx) => ({
        x: (idx / (c.l3.milestones.length - 1)) * 100,  // 归一化到 0-100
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
      <thead><tr><th>维度</th>${selected.map(c => `<th>${c.name}</th>`).join('')}</tr></thead>
      <tbody>
        ${fields.map(([k, fn]) => `
          <tr><td><strong>${k}</strong></td>${selected.map(c => `<td>${fn(c) ?? '—'}</td>`).join('')}</tr>
        `).join('')}
      </tbody>
    </table>
  `;
  wrap.innerHTML = html;
}

/* ───────────────── Tab 4: 设计模式库 ───────────────── */
function renderPatterns() {
  // 统计每个 tag 在所有竞品里出现的次数 + 位置
  const usage = {}; // tag -> [{competitorName, milestoneLabel, milestoneIdx}]
  window.COMPETITORS.forEach(c => {
    if (c.status !== 'complete' || !c.l3 || !c.l3.milestones) return;
    c.l3.milestones.forEach(m => {
      (m.tags || []).forEach(t => {
        if (!usage[t]) usage[t] = [];
        usage[t].push({ competitor: c.name, label: m.label, idx: m.idx });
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

/* ───────────────── 图片放大 modal ───────────────── */
function initImageOverlay() {
  const overlay = document.getElementById('image-overlay');
  overlay.addEventListener('click', () => overlay.classList.remove('show'));
}
function openImageOverlay(src) {
  document.getElementById('image-overlay-img').src = src;
  document.getElementById('image-overlay').classList.add('show');
}
