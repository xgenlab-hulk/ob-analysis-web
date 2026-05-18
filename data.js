/**
 * 竞品 OB 流程分析数据
 *
 * 添加新竞品流程：
 *   1. 把视频里 8-15 个里程碑屏的截图放到 screenshots/<id>/ 文件夹
 *   2. 复制下面的 COMPETITOR_TEMPLATE，把字段填好
 *   3. push 到 window.COMPETITORS 数组
 *   4. 刷新 index.html 即可看到
 */

window.COMPETITORS = [
  // ─────────────────────────────────────────────────────────────
  //  Arvin —— 完整示例（参照标准）
  // ─────────────────────────────────────────────────────────────
  {
    id: 'arvin',
    name: 'Arvin',
    vendor: 'Idealabs',
    logo: 'screenshots/arvin/01-splash.jpg',
    category: 'AI Ads / AI Product Photography',
    targetMarket: '出海，主投美国/东南亚',
    analyzedAt: '2026-05-15',
    status: 'complete',

    // ───── L1 基础档案 ─────
    l1: {
      businessModel: '订阅为主 + 部分 IAA',
      pricing: [
        { plan: 'Yearly', price: '$39.99/年', perWeek: '$0.77/week', badge: 'Save 91%', default: true },
        { plan: 'Weekly', price: '$8.99/week', anchor: true }
      ],
      freeTrial: false,
      totalScreens: 18,
      targetUserProfile: '预算敏感的中小电商卖家 / 独立站新手 / TikTok Shop 玩家',
      profileSignals: [
        '演示例子全是中小卖家的产品（洗面奶/护肤/零食/首饰）',
        '$0.77/week 颗粒化报价指向冲动消费决策',
        'Save 91% 强折扣锚定指向预算敏感人群',
        '功能矩阵覆盖 Logo/SVG 等小卖家自助场景，非 enterprise 工具'
      ]
    },

    // ───── L2 核心信仰链 + 反对意见 ─────
    l2: {
      beliefChain: {
        from: '我的产品图很丑，销量上不去',
        to: '不订阅 Arvin = 放弃增长',
        narrative: '产品图变美 → 美图能让我多卖货 → Arvin 还能解决品牌所有视觉需求 → 已经有 12M 人在用 → 现在不订阅就是放弃增长'
      },
      objections: [
        {
          name: '替代品疑虑',
          userVoice: '我自己用 Midjourney 也能出这种图',
          handling: '把价值定位从"AI 出图"切换成"销售结果"——Midjourney 不卖销售结果',
          handledOn: ['⑪销售跳动'],
          strength: 'high',
          note: '这是整个 OB 最聪明的一手'
        },
        {
          name: '使用频率疑虑',
          userVoice: '我就一两个产品，没必要订阅',
          handling: '展示模板瀑布流 + 全套工具，把"出图工具"包装成"持续运营套件"',
          handledOn: ['⑫模板瀑布', '⑭全套工具'],
          strength: 'high'
        },
        {
          name: '价格疑虑',
          userVoice: '$39.99/年好像有点贵',
          handling: '$0.77/week 颗粒化 + 91% off 锚定 + 4 条 Unlimited 权益（让"无限"对冲价格）',
          handledOn: ['⑰Paywall入'],
          strength: 'medium'
        },
        {
          name: '信任疑虑',
          userVoice: '这是个野鸡 app 吧',
          handling: '12M users + 50M images + 2025 Essential 奖章，密度极高（至少出现 3 次）',
          handledOn: ['③社会证明', '⑮个性化样片'],
          strength: 'medium'
        },
        {
          name: '效果疑虑',
          userVoice: 'AI 出图真的好用吗？',
          handling: 'BEFORE/AFTER 强对比直接演示，多变体 + 多品类模板矩阵',
          handledOn: ['⑥-⑩', '⑫模板瀑布'],
          strength: 'high'
        }
      ],
      unhandledObjections: [
        '数据安全疑虑（产品图上传是否安全，未处理；可能流失奢侈品/医美等敏感品类客户）',
        '生成可控性疑虑（用户能改多少？仅展示成片，不展示编辑流程）'
      ]
    },

    // ───── L3 三板斧逐屏打分 ─────
    l3: {
      milestones: [
        { idx: 1,  label: 'Splash',         screenshot: 'screenshots/arvin/01-splash.jpg',
          emotion: 25, expectation: 20, value: 10,
          intent: '建立品牌门面，"From Idealabs" 暗示母厂背书',
          tags: ['#brand_animation', '#vendor_endorsement'],
          text: 'arvin / From Idealabs' },
        { idx: 2,  label: '品牌口号',        screenshot: 'screenshots/arvin/02-brand-slogan.jpg',
          emotion: 42, expectation: 38, value: 18,
          intent: '电影感开场，关键词彩色高亮循环切换（PRODUCT/BRAND/STORE）',
          tags: ['#cinematic_intro', '#animated_typography'],
          text: 'Arvin brings your PRODUCT to life.' },
        { idx: 3,  label: '社会证明',        screenshot: 'screenshots/arvin/03-social-proof.jpg',
          emotion: 50, expectation: 62, value: 28,
          intent: '三块奖章前置建立信任；ATT 弹窗在此触发，借社会证明权威光环提升 Allow 率',
          tags: ['#social_proof_density', '#award_badge', '#att_strategic_timing'],
          text: '12M Users / 50M+ Images / 2025 Essential AI Business App' },
        { idx: 4,  label: '账号分叉',        screenshot: 'screenshots/arvin/04-account-fork.jpg',
          emotion: 35, expectation: 58, value: 28,
          intent: '老用户分流，避免重复 OB；问句式降低决策压力',
          tags: ['#returning_user_branch'],
          text: 'Do you already have an Arvin account?' },
        { idx: 5,  label: '功能问卷',        screenshot: 'screenshots/arvin/05-intent-quiz.jpg',
          emotion: 55, expectation: 68, value: 35,
          intent: '第 1 道意图问卷：选你想用的功能（隐式分群）',
          tags: ['#intent_quiz', '#feature_glimpse'],
          text: 'What brings you here? AI Product Model / Background / Video...' },
        { idx: 6,  label: 'BEFORE',          screenshot: 'screenshots/arvin/06-before.jpg',
          emotion: 32, expectation: 50, value: 28,
          intent: '故意拍丑的真实场景图，锚定用户"我也是这样"',
          tags: ['#problem_anchor', '#self_reference'],
          text: '（浴室洗手台上的洗面奶，普通灯光）' },
        { idx: 7,  label: 'AFTER ①',         screenshot: 'screenshots/arvin/07-after-citrus.jpg',
          emotion: 85, expectation: 78, value: 70,
          intent: '⭐ Magic Moment——同一个产品变身鲜艳广告，反差极大',
          tags: ['#magic_moment', '#before_after', '#instant_value'],
          text: '（橙色背景，柠檬+牛奶飞溅广告大片）' },
        { idx: 8,  label: 'AFTER ②',         screenshot: 'screenshots/arvin/08-after-beach.jpg',
          emotion: 80, expectation: 82, value: 76,
          intent: '多变体强化"一键多版本"，扩大想象空间',
          tags: ['#multi_variant', '#scene_diversity'],
          text: '（海滩 + 沙滩巾 + 太阳镜 + 同款产品）' },
        { idx: 9,  label: '视频卖点',        screenshot: 'screenshots/arvin/09-video-cta.jpg',
          emotion: 75, expectation: 82, value: 76,
          intent: '一句话总结刚才演示了什么 + 第一次 CONTINUE',
          tags: ['#value_recap', '#one_click_promise', '#sunk_cost_continue'],
          text: 'Create Premium AI Videos in One Click' },
        { idx: 10, label: '对比拼图',        screenshot: 'screenshots/arvin/10-before-after-collage.jpg',
          emotion: 78, expectation: 82, value: 80,
          intent: 'BEFORE/AFTER 左右并排做强对比 reinforcement',
          tags: ['#side_by_side', '#contrast_emphasis'],
          text: '（左：丑浴室图 / 右：海滩广告大片）' },
        { idx: 11, label: '销售跳动',        screenshot: 'screenshots/arvin/11-sales-card.jpg',
          emotion: 88, expectation: 86, value: 90,
          intent: '⭐⭐⭐ 价值翻译核心一击——把美图翻译为销售数字（71→100+），处理"我用 Midjourney 也能做"的最大反对意见',
          tags: ['#business_outcome', '#mock_commerce_card', '#animated_engagement', '#objection_handler'],
          text: 'Boost Your Sales Instantly — Sold 71→100+ 飘心动画' },
        { idx: 12, label: '模板瀑布',        screenshot: 'screenshots/arvin/12-templates-grid.jpg',
          emotion: 70, expectation: 86, value: 86,
          intent: '多品类样片瀑布，让所有品类用户都能找到"我"',
          tags: ['#category_breadth', '#waterfall_gallery'],
          text: 'Tons of Templates For Every Product' },
        { idx: 13, label: '品类问卷',        screenshot: 'screenshots/arvin/13-category-quiz.jpg',
          emotion: 55, expectation: 82, value: 78,
          intent: '第 2 道意图问卷：绑定品类，为后续个性化样片蓄势',
          tags: ['#category_quiz', '#personalization_setup'],
          text: 'What product do you want to showcase? Food / Clothes / Jewelry...' },
        { idx: 14, label: '全套工具',        screenshot: 'screenshots/arvin/14-all-in-one-suite.jpg',
          emotion: 72, expectation: 92, value: 88,
          intent: '⭐ 从单点功能扩到全栈套件，提升订阅 ROI 感知',
          tags: ['#all_in_one_narrative', '#feature_mosaic', '#scope_expansion'],
          text: 'All-in-One AI Business Suite' },
        { idx: 15, label: '个性化样片',      screenshot: 'screenshots/arvin/15-personalized-samples.jpg',
          emotion: 82, expectation: 92, value: 92,
          intent: '根据品类问卷展示对应类目的精美样片瀑布 + 重提 2025 Essential 奖章',
          tags: ['#personalized_showcase', '#award_callback', '#category_specific'],
          text: '2025 Essential AI Business App（按品类展示）' },
        { idx: 16, label: 'YES,GROW!',       screenshot: 'screenshots/arvin/16-yes-grow.jpg',
          emotion: 92, expectation: 90, value: 93,
          intent: '⭐⭐ 决策催化峰值——CTA 措辞从支付转为成长宣言',
          tags: ['#emotional_cta', '#growth_framing', '#decision_peak'],
          text: '50+ Million Images Generated / Ready to Boost Your Business Now? / YES, LET\'S GROW!' },
        { idx: 17, label: 'Paywall 入',     screenshot: 'screenshots/arvin/17-paywall-before.jpg',
          emotion: 76, expectation: 88, value: 90,
          intent: 'Paywall 顶部 hero 用 BEFORE 图，提醒"你不订阅 = 留在 BEFORE 状态"',
          tags: ['#paywall_callback', '#loss_aversion'],
          text: 'Sell Smarter with Pro / Elevate your brand with studio-grade visuals' },
        { idx: 18, label: 'Paywall 循',     screenshot: 'screenshots/arvin/18-paywall-cycle.jpg',
          emotion: 80, expectation: 88, value: 92,
          intent: 'Hero 区域持续循环切换 AFTER 样片，延长决策窗口里的说服强度',
          tags: ['#dynamic_hero', '#sustained_persuasion'],
          text: '（柠檬广告 / Zingers 薯片 / 西瓜冰沙循环切换）' }
      ]
    },

    // ───── L4 设计模式 checklist ─────
    l4: {
      entry: '品牌动画',
      socialProofTypes: ['数字 (12M users / 50M images)', '奖章 (2025 Essential)'],
      magicMomentScreenIdx: 7,
      magicMomentTiming: '约第 38 秒',
      personalizationCollection: 2,
      personalizationDisplay: true,
      paywallType: '硬墙',
      pricingTiers: 2,
      freeTrial: false,
      defaultPlan: '年订',
      closeRetention: '推测有（未拍到挽留弹窗）',
      restoreLocation: '右上',
      continueClicks: 6,
      sunkCostDesign: true,
      attDialog: '在第 3 屏社会证明时触发'
    },

    // ───── L5 Paywall 深拆 ─────
    l5: {
      heroType: '动态切换样片库',
      heroDescription: 'Hero 区域 ~40% 屏幕高度，多张 AI 转化样片（柠檬广告/Zingers/西瓜冰沙）循环切换，每张约 3-5 秒',
      title: 'Sell Smarter with Pro',
      subtitle: 'Elevate your brand with studio-grade visuals',
      benefits: [
        { text: 'Unlimited AI Backgrounds', note: '第 1 个 Unlimited' },
        { text: 'Unlimited On-Model Photos', note: '第 2 个 Unlimited，强化无限感知' },
        { text: 'Full Access to All AI Tools', note: 'Full Access 解锁全栈' },
        { text: '5 AI Videos Every Week', note: '唯一带数量限制，用 "Every Week" 软化为频次价值' }
      ],
      ctaText: 'Continue →',
      ctaDesign: '渐变粉橙黄大按钮，箭头暗示前进',
      defaultSelectedPlan: 'Yearly',
      priceGranularity: '$0.77/week (折算)',
      anchorStrategy: 'Weekly $8.99 作为价格锚，让 Yearly 看着便宜；Save 91% 黄色徽章视觉锚定',
      legalDisclaimer: '底部小字，方案切换时金额动态更新（合规细节扎实）',
      mathCheck: '$8.99 × 52 = $467.48 vs $39.99 yearly = 91.4% 折扣，与 "Save 91%" 完全匹配',
      paywallScreenshot: 'screenshots/arvin/18-paywall-cycle.jpg'
    },

    // ───── L6 3 个关键洞察 ─────
    l6: {
      innovation: '把美学价值（BEFORE/AFTER）翻译为销售价值（Sold 71→100+ 飘心卡），直接处理"我自己用 Midjourney 也能做"的核心反对意见。这是整个 OB 最聪明的一手——把竞争维度从"出图能力"切换到"销售结果"，让 Midjourney/Sora 无法替代。',
      contrarian: '硬墙 Paywall + 完全无 Free Trial 的"零软介绍"策略。绝大多数 AI 订阅类应用都用 3-day/7-day Free Trial 软化决策，Arvin 反其道而行，赌的是 OB 说服力够强不需要试用挽留。配合 Save 91% 强折扣和 $0.77/week 颗粒化报价，把"硬转化"做成可承受方案。',
      weakness: 'OB 完全没处理"数据安全疑虑"（用户产品图上传是否安全），这是奢侈品/医美/隐私敏感品类用户的核心顾虑。同时也未展示"生成可控性"——用户只看到成片，不知道能不能调，这会让重度自主权用户（资深设计师/品牌 owner）犹豫。'
    }
  },

  // ─────────────────────────────────────────────────────────────
  //  以下为占位竞品 —— 等待视频上传后填充
  // ─────────────────────────────────────────────────────────────
  {
    id: 'placeholder-1',
    name: '竞品 #2（待填）',
    vendor: '—',
    logo: '',
    category: 'AI Ads / TBD',
    targetMarket: '—',
    analyzedAt: '',
    status: 'pending',
    placeholderNote: '上传视频后，我会按 Arvin 同套框架填充 L1-L6 完整数据'
  },
  {
    id: 'placeholder-2',
    name: '竞品 #3（待填）',
    vendor: '—',
    logo: '',
    category: 'AI Ads / TBD',
    targetMarket: '—',
    analyzedAt: '',
    status: 'pending',
    placeholderNote: '上传视频后，我会按 Arvin 同套框架填充 L1-L6 完整数据'
  }
];

// 设计模式 tag 词库（30 个核心，覆盖 95% 场景，可继续扩展）
window.TAG_LIBRARY = {
  // —— 入场类 ——
  '#brand_animation':           { category: '入场', desc: '品牌动画/Logo 开场' },
  '#vendor_endorsement':        { category: '入场', desc: '母厂/团队背书' },
  '#cinematic_intro':            { category: '入场', desc: '电影感大字幕开场' },
  '#animated_typography':        { category: '入场', desc: '关键词动态高亮/循环切换' },

  // —— 社会证明类 ——
  '#social_proof_density':       { category: '社会证明', desc: '多种社证密集出现' },
  '#award_badge':                { category: '社会证明', desc: '奖章/认证徽章' },
  '#user_count':                 { category: '社会证明', desc: '用户数量展示' },
  '#media_quotes':               { category: '社会证明', desc: '媒体引用/评论嵌入' },

  // —— Magic Moment 类 ——
  '#magic_moment':               { category: '价值演示', desc: '核心价值时刻（强反差/瞬间惊喜）' },
  '#before_after':               { category: '价值演示', desc: 'BEFORE/AFTER 对比' },
  '#side_by_side':               { category: '价值演示', desc: '左右并排对比' },
  '#instant_value':              { category: '价值演示', desc: '瞬间出价值（无需等待）' },
  '#multi_variant':              { category: '价值演示', desc: '多变体展示（一键多版本）' },
  '#scene_diversity':            { category: '价值演示', desc: '多场景应用展示' },
  '#problem_anchor':             { category: '价值演示', desc: '锚定用户痛点的 BEFORE 设计' },
  '#self_reference':             { category: '价值演示', desc: '让用户产生"这就是我"的代入' },
  '#contrast_emphasis':          { category: '价值演示', desc: '强对比强化记忆' },
  '#value_recap':                { category: '价值演示', desc: '价值演示后的一句话总结' },

  // —— 业务结果/转化类 ——
  '#business_outcome':           { category: '业务结果', desc: '从功能价值翻译为业务结果' },
  '#mock_commerce_card':         { category: '业务结果', desc: '模拟电商列表/订单卡片' },
  '#animated_engagement':        { category: '业务结果', desc: '点赞/订单数动态滚动' },
  '#objection_handler':          { category: '业务结果', desc: '专门设计来处理某个反对意见' },

  // —— 个性化类 ——
  '#intent_quiz':                { category: '个性化', desc: '功能/用途意图问卷' },
  '#category_quiz':              { category: '个性化', desc: '品类/场景问卷' },
  '#feature_glimpse':            { category: '个性化', desc: '问卷选项中预展示功能' },
  '#personalization_setup':      { category: '个性化', desc: '为后续个性化做信号采集' },
  '#personalized_showcase':      { category: '个性化', desc: '根据用户选择展示对应内容' },
  '#category_specific':          { category: '个性化', desc: '品类专属样片' },
  '#category_breadth':           { category: '个性化', desc: '多品类广度展示' },
  '#waterfall_gallery':          { category: '个性化', desc: '瀑布流样片画廊' },

  // —— 全栈/广度类 ——
  '#all_in_one_narrative':       { category: '价值扩展', desc: '从单点功能扩到全栈套件叙事' },
  '#feature_mosaic':             { category: '价值扩展', desc: '功能瓦片墙背景滚动' },
  '#scope_expansion':            { category: '价值扩展', desc: '主动扩大用户对产品的预期' },

  // —— 进入 Paywall 前催化 ——
  '#emotional_cta':              { category: '决策催化', desc: '情绪化 CTA 措辞（YES! / Let\'s Grow）' },
  '#growth_framing':             { category: '决策催化', desc: '把支付决策包装为成长决策' },
  '#decision_peak':              { category: '决策催化', desc: '情绪到达峰值的决策时刻' },
  '#sunk_cost_continue':         { category: '决策催化', desc: '多次 CONTINUE 累积沉没成本' },

  // —— Paywall 类 ——
  '#paywall_callback':           { category: 'Paywall', desc: 'Paywall hero 回调 OB 中的画面' },
  '#loss_aversion':              { category: 'Paywall', desc: '损失厌恶设计（不订阅就...）' },
  '#dynamic_hero':               { category: 'Paywall', desc: 'Paywall 顶部动态切换内容' },
  '#sustained_persuasion':       { category: 'Paywall', desc: '在用户犹豫期持续刺激' },
  '#price_granularity':          { category: 'Paywall', desc: '$/week 等小颗粒度报价' },
  '#anchor_pricing':             { category: 'Paywall', desc: '高价方案做锚衬托低价方案' },
  '#unlimited_perception':       { category: 'Paywall', desc: '多个 Unlimited 强化无限感' },
  '#scarcity_savings':           { category: 'Paywall', desc: 'Save X% / Limited offer 等紧迫感' },

  // —— 合规类 ——
  '#att_strategic_timing':       { category: '合规', desc: 'ATT 弹窗在信任峰值时触发' },
  '#returning_user_branch':      { category: '合规', desc: '老用户分流避免重复 OB' }
};

// 评分锚点（用于团队成员对齐打分尺度）
window.SCORING_ANCHORS = {
  emotion: [
    { range: '0-20',   label: '冷淡',     example: '纯文字 splash 页 / 静态法律披露' },
    { range: '21-40',  label: '兴趣激活', example: '列出功能列表 / 静态品牌口号' },
    { range: '41-60',  label: '中等卷入', example: '意图问卷 / 一般演示' },
    { range: '61-80',  label: '明显刺激', example: 'BEFORE→AFTER 第一次反差' },
    { range: '81-100', label: '强烈冲击', example: 'YES, LET\'S GROW! 决策亢奋 peak' }
  ],
  expectation: [
    { range: '0-20',   label: '未建立',     example: '产品功能完全未知' },
    { range: '21-40',  label: '模糊承诺',   example: '"AI-powered" 空洞口号' },
    { range: '41-60',  label: '具体承诺',   example: '"Turn plain photos into ads"' },
    { range: '61-80',  label: '承诺+证据',  example: '承诺 + 1 次演示 + 1 次社证' },
    { range: '81-100', label: '高密度证据', example: '演示 + 社证 + 品类化个性' }
  ],
  value: [
    { range: '0-20',   label: '无感知',     example: 'OB 还未展示价值' },
    { range: '21-40',  label: '抽象价值',   example: '"让创作更简单"' },
    { range: '41-60',  label: '功能价值',   example: '"一键变高清"' },
    { range: '61-80',  label: '业务价值',   example: '"提升销售转化"' },
    { range: '81-100', label: '综合价值',   example: '功能+业务+情感+社会全维度' }
  ]
};
