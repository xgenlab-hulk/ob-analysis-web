/**
 * 竞品 OB 流程分析数据
 *
 * 添加新竞品流程：
 *   1. 把视频里 8-15 个里程碑屏的截图放到 screenshots/<id>/ 文件夹
 *   2. 复制下面已有竞品的结构，按字段填好
 *   3. push 到 window.COMPETITORS 数组
 *   4. 刷新 index.html 即可看到
 *
 * 数据层级：
 *   L0  外部档案 (App Store 等外部信号，三角验证用)
 *   L1  基础档案
 *   L2  核心信仰链 + 反对意见处理
 *   L3  三板斧逐屏打分
 *   L4  设计模式 checklist
 *   L5  Paywall 深拆
 *   L6  3 个关键洞察
 *
 * Arvin 多变体说明：
 *   Arvin 在意图问卷选择不同目的后会进入不同 OB 子流程，
 *   这里把每个变体作为独立竞品条目（共享 L0 + 部分 L1），各自完整 L2-L6。
 */

// ─────────────────────────────────────────────────────────────
//  Arvin 共享数据（5 个变体共用的外部档案与基础信息）
// ─────────────────────────────────────────────────────────────
const ARVIN_SHARED = {
  vendor: 'IdeaLabs Pte. Ltd.',
  category: 'AI Ads / AI Product Photography',
  targetMarket: '出海全球，含美/日/韩/华语圈/欧洲/东南亚（15 种语言）',
  analyzedAt: '2026-05-18',

  // ───── L0 外部档案（来自 App Store 公开数据） ─────
  l0: {
    appStoreId: '6446556788',
    appStoreUrl: 'https://apps.apple.com/us/app/arvin-ai-product-photo-maker/id6446556788',
    appName: 'Arvin®: AI Product Photo Maker',
    appSubtitle: 'Fashion model & background',

    developer: {
      name: 'IdeaLabs Pte. Ltd.',
      location: '新加坡 (Singapore)',
      strategy: 'AI 工具矩阵厂商',
      portfolio: [
        { name: 'Avatoon',  desc: 'AI 头像创作', launchedFirst: true },
        { name: 'Brainiac', desc: 'AI 作业辅导' },
        { name: 'Next Ink', desc: 'AI 纹身设计' },
        { name: 'Beautify', desc: 'AI 发型试戴' },
        { name: 'YayTalk',  desc: 'AI 英语学习' },
        { name: 'Arvin',    desc: 'AI 产品图（本品）', current: true }
      ],
      portfolioInsight: '6 个活跃 app，全部走 AI 工具 + 订阅模式。从 AI 聊天 → Logo Maker → Product Photo 的迭代路径，说明核心能力不是模型，而是「AI 应用产品化 + ASO 增长」'
    },

    status: {
      currentVersion: '2.5.5',
      lastUpdated: '2026-05-15（抓取时距更新仅 21 分钟）',
      updateCadence: '近 1 个月 7 次更新（≈ 每 4–5 天一次）',
      changelogPattern: '90% 更新内容是 "More Model Photos / Background Templates Added"',
      contentMoatNote: '内容供给（模板库）是核心壁垒，模型本身可能调用通用 API',
      appSize: '164.5 MB',
      iosVersion: 'iOS 13.0+',
      ageRating: '9+',
      appStoreCategory: 'Graphics & Design'
    },

    reception: {
      rating: 4.6,
      ratingsCount: '118.8K',
      ratingsCountNote: '（截至 2026-05，来源 MWM ASO 数据库）',
      downloads: '7.5M+',
      downloadsNote: '（注意：OB 流程内宣称的 "12M Users Worldwide" 实际 inflated 60%）',
      firstReleased: '2023-04-25（已运营 3 年）',
      currentRank: 'US iPhone Graphics & Design 类目排名 30 名外（非 top），靠付费投放和 ASO 拉量',
      languages: 15,
      languagesList: ['English', 'Japanese', 'Korean', 'Simplified Chinese', 'Traditional Chinese', 'Spanish', 'French', 'German', 'Portuguese', 'Russian', 'Turkish', 'Thai', 'Indonesian', 'Malay', 'Filipino'],
      marketCoverage: '覆盖了几乎所有 AI 订阅有付费力的市场（含我们目标的美/日/阿联酋阿语）',
      comparableApps: ['Canva', 'Adobe Express', 'Bazaart', 'Ideogram AI', 'MiriCanvas']
    },

    // ASO 推广截图（来自 App Store 官方，由 MWM 数据库索引）
    asoScreenshots: [
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/14/d9/53/14d9533e-0f74-fea4-45bf-152344423805/UI_1.jpg/471x1024.jpeg', title: 'AI Letter Logos', desc: '展示 "SB" 字母 logo 在专业网格背景上的呈现' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/85/95/0b/85950bdf-3aea-6db3-da23-eef73e15129b/name2.png/471x1024.jpeg', title: 'Personalized Name Logos', desc: '名字 logo 多风格 + 个性化手写字体' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8d/5f/df/8d5fdfcc-cfdd-e1f5-e197-6417df50ccf5/3__U00281_U0029.jpg/471x1024.jpeg', title: 'Curated Logo Gallery', desc: '创意 logo 设计与主题示例集（朋克骷髅 / 都市山羊 icon）' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c2/1f/59/c21f594a-bf8f-5442-8e81-51203ef09f2c/4.jpg/471x1024.jpeg', title: 'Brand Application Previews', desc: '"Flame" logo 在多种品牌物料上的真实预览' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/51/01/01/51010134-0731-bcd7-049c-a313cf80283c/5.jpg/471x1024.jpeg', title: 'Guided Logo Creation', desc: '输入品牌 prompt + 选择 Signature/Monogram 风格' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bc/9c/77/bc9c772e-4e1f-43e2-1a80-2718e0465f92/6.jpg/471x1024.jpeg', title: 'Instant Logo Concepts', desc: '即时 logo 概念集（IRONCLAW tiger / Elegance Couture swan）' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6a/29/80/6a298013-f89e-7b48-9257-ad1071dbff9c/7.jpg/471x1024.jpeg', title: 'Extensive Template Library', desc: '分类 logo 模板库（含 RAVENS mascot logo）' }
    ],
    asoMismatchInsight: '⚠️ 关键发现：App Store 标题已改为 "AI Product Photo Maker"，但全部 7 张 ASO 推广截图仍然展示的是 Logo Maker 旧产品线。这是 ASO 转型滞后的明显信号 —— 厂商可能在等待 Product Photo 的素材确认转化率优于现有 Logo Maker 素材后再更换。这也意味着 Arvin 当前的 App Store 进店流量主要来自 Logo Maker 关键词。',

    officialPositioning: {
      tagline: 'Upgrade your product visuals with Arvin®—your all-in-one AI studio for your business and brand.',
      onePager: 'Turn ordinary product photos into professional, high-quality visuals in seconds. No design skills needed.',
      features: [
        { name: 'AI Fashion Model Generator', desc: 'Create realistic on-model photos instantly for clothing, shoes, bags' },
        { name: 'AI Background Generator',    desc: 'Replace backgrounds with stylish, branded, or lifestyle scenes' },
        { name: 'AI Product Video Generator', desc: 'Turn product photos into dynamic, eye-catching videos' },
        { name: 'AI Ghost Mannequin',         desc: 'Remove mannequins and distractions' },
        { name: 'AI Logo & Branding Design',  desc: 'Generate logos and visual assets' }
      ],
      crossCheck: 'App Store subtitle 突出 "Fashion model & background"，说明厂商把这两个作为核心引流卖点；但 OB 流程里 AI Video 变体反而推视频，说明各变体 OB 有独立的"主推线"'
    },

    iapList: [
      { name: 'Arvin Pro Weekly',                       price: '$8.99/week',       group: 'Arvin Pro 主订阅', note: '当前主推' },
      { name: 'Arvin AI Logo Maker Pro Yearly',         price: '$39.99/year',      group: 'Arvin Logo Maker 旧线', note: 'OB 里看到的年订就是这个' },
      { name: 'Arvin AI Logo Maker Pro Yearly (高价)',  price: '$59.99/year',      group: 'Arvin Logo Maker 旧线', note: '动态定价 A/B 试验中' },
      { name: 'Arvin AI Logo Maker Pro Weekly',         price: '$8.99/week',       group: 'Arvin Logo Maker 旧线' },
      { name: 'Chat Genius Week3 VIP',                  price: '$6.99/3-week',     group: 'Chat Genius（祖产）', note: 'AI 聊天遗留订阅' },
      { name: 'Chat Genius Year VIP',                   price: '$39.99/year',      group: 'Chat Genius（祖产）' },
      { name: 'Chat Genius Year1 Discount VIP',         price: '$19.99/year',      group: 'Chat Genius（祖产）', note: '挽回折扣' },
      { name: 'AI Video Credits Pack 0.99',             price: '$0.99 one-time',   group: '消耗品', note: '不订阅按次充值（兜底）' },
      { name: 'AI Video Credits Pack 9.99',             price: '$9.99 one-time',   group: '消耗品' },
      { name: 'Arvin Avatar Pack2',                     price: '$1.99 one-time',   group: '消耗品' }
    ],
    iapInsights: [
      '主力订阅 = Arvin Pro $8.99/wk + Arvin AI Logo Maker Pro $39.99/y',
      '$59.99/y 与 $39.99/y 并存说明在做动态定价 A/B 测试',
      '"Chat Genius" 系列是祖产，揭示了 Arvin 从 AI 聊天 → Logo Maker → Product Photo 的迭代路径',
      '$0.99 / $9.99 的 AI Video Credits 消耗品包是订阅外的兜底变现',
      '✅ 完全无 IAA — IAP 是唯一变现方式（订阅 + 消耗品）'
    ],

    privacy: {
      dataTracking: ['Purchases', 'Identifiers', 'Usage Data'],
      dataLinkedToYou: ['Purchases', 'Identifiers', 'Usage Data'],
      attBehavior: 'OB 流程中在第 3 屏社会证明出现时弹 ATT 弹窗（信任峰值时机）'
    },

    strategicTakeaways: [
      'IdeaLabs 是典型新加坡出海 AI 工具矩阵厂商，6 个活跃 app 全部 AI + 订阅',
      'Arvin 现处于"已成熟中型应用"阶段：118.8K 评分 / 4.6 星 / 7.5M+ 下载 / 已运营 3 年',
      '美国 Graphics & Design 类目排名 30 名外，靠付费投放和 ASO 拉量（不靠自然榜单）',
      '更新节奏极快（每 4–5 天一次），但 90% 是模板增量——内容供给壁垒',
      '15 种本地化语言 + 已运营 3 年，是稳定运营的商业产品',
      '🔥 ASO 与 OB 错位：App Store 标题已切换到 "AI Product Photo Maker"，但截图仍然展示 Logo Maker。这说明产品转型期截图保留旧素材换流量是常见策略',
      '✅ OB 中的 "12M Users" 是 inflated 数字（真实 7.5M 下载），属于行业内常见的社证夸张手法'
    ]
  }
};

// ─────────────────────────────────────────────────────────────
//  竞品数据
// ─────────────────────────────────────────────────────────────
window.COMPETITORS = [

  // ════════════════════════════════════════════
  //  Arvin（单条目，OB 内含多变体）
  // ════════════════════════════════════════════
  {
    ...ARVIN_SHARED,
    id: 'arvin',
    name: 'Arvin',
    logo: 'screenshots/arvin-ai-video/showcase-shot/page1/f008.jpg',
    status: 'complete',

    // 变体分叉说明
    variantsInfo: {
      mechanism: '用户在第 5 屏"What brings you here?"意图问卷做选择后，⑥–⑨ 屏的 demo 内容会按选择分支化（其他屏共享）',
      analyzedVariants: ['AI Video（已完成）', 'AI Model（待分析）', 'Ghost Mannequin（待分析）'],
      skippedVariants: ['LogoMaker（属于 Arvin 旧产品线）', 'Remove Background（暂未分析）'],
      designPatternNote: '变体分叉本身是一种"个性化 onboarding"设计模式 —— 让每类用户都看到"为我而做"的 demo，提升代入感和转化率'
    },

    l1: {
      businessModel: '纯订阅 (IAP only，无 IAA)',
      pricing: [
        { plan: 'Yearly', price: '$39.99/年', perWeek: '$0.77/week', badge: 'Save 91%', default: true },
        { plan: 'Weekly', price: '$8.99/week', anchor: true }
      ],
      freeTrial: false,
      totalScreens: 18,
      targetUserProfile: '预算敏感的中小电商卖家 / 独立站新手 / TikTok Shop 玩家（已被 App Store 多语言覆盖三角验证）',
      profileSignals: [
        'OB 演示用的全是中小卖家产品（洗面奶/护肤/零食/首饰）',
        '$0.77/week 颗粒化报价指向冲动消费决策',
        'Save 91% 强折扣锚定指向预算敏感人群',
        'App Store 15 种语言覆盖 + Fashion Model 副标，确认面向全球电商个体卖家',
        'IAP 含 $0.99 / $9.99 消耗品包，照顾不订阅的薄付费用户'
      ]
    },

    l2: {
      beliefChain: {
        from: '我的产品图很丑，销量上不去',
        to: '不订阅 Arvin = 放弃增长',
        narrative: '产品图变美 → 美图能让我多卖货 → Arvin 还能解决品牌所有视觉需求 → 已经有 12M 人在用 → 现在不订阅就是放弃增长'
      },
      objections: [
        { name: '替代品疑虑', userVoice: '我自己用 Midjourney 也能出这种图', handling: '把价值定位从"AI 出图"切换成"销售结果"——Midjourney 不卖销售结果', handledOn: ['⑪销售跳动'], strength: 'high', note: '这是整个 OB 最聪明的一手' },
        { name: '使用频率疑虑', userVoice: '我就一两个产品，没必要订阅', handling: '展示模板瀑布流 + 全套工具，把"出图工具"包装成"持续运营套件"', handledOn: ['⑫模板瀑布', '⑭全套工具'], strength: 'high' },
        { name: '价格疑虑', userVoice: '$39.99/年好像有点贵', handling: '$0.77/week 颗粒化 + 91% off 锚定 + 4 条 Unlimited 权益', handledOn: ['⑰Paywall入'], strength: 'medium' },
        { name: '信任疑虑', userVoice: '这是个野鸡 app 吧', handling: '12M users + 50M images + 2025 Essential 奖章；L0 实际数据 4.6 星/56K 评分进一步验证', handledOn: ['③社会证明', '⑮个性化样片'], strength: 'medium' },
        { name: '效果疑虑', userVoice: 'AI 出图真的好用吗？', handling: 'BEFORE/AFTER 强对比演示 + 多变体 + 多品类模板', handledOn: ['⑥-⑩', '⑫模板瀑布'], strength: 'high' }
      ],
      unhandledObjections: [
        '数据安全疑虑（产品图上传是否安全；可能流失奢侈品/医美等敏感品类客户）',
        '生成可控性疑虑（只展示成片，不展示编辑流程，重度自主权用户犹豫）'
      ]
    },

    l3: {
      variants: [{
      key: 'ai-video',
      name: 'AI Video',
      desc: '意图问卷选 "AI Video" 后进入的子流程；OB 推「一键产品视频生成」',
      videoUrl: 'videos/arvin-ai-video.mp4',
      videoDuration: 123,
      overview: {
        emotionPattern: {
          shape: '尖峰型 ⛰️⛰️⛰️',
          peaks: ['④Magic Moment 多变体 (85)', '⑤销售跳动 (90)', '⑨YES,GROW (92)'],
          valleys: ['②账号分叉 (35)', '⑦品类问卷 (55)'],
          summary: '10 个页面节奏：④Magic Moment（4 张 AFTER 变体）是第一波惊喜，⑤销售跳动卡（Boost Your Sales / Sold 71→100+）是业务结果一击，⑨YES,GROW 是决策催化峰值。情绪曲线"心电图"型，3 个尖峰之间用过渡屏（②/⑦）有节奏地回落。'
        },
        expectationPattern: {
          shape: '阶梯型 📈',
          climb: ['①入场组合 (62)', '④AFTER (82)', '⑥模板广度 (86)', '⑧全套工具 (92)'],
          summary: '①入场组合（splash + 品牌口号 + 社证）累计抬升到 62，④Magic Moment 把预期推到 82，⑥模板瀑布扩到 86（"多品类都能用"），⑧全套工具到达 92 的高位平台。预期一旦升上去就不回落。'
        },
        valuePattern: {
          shape: '渐进型 📊',
          escalation: ['④美学价值 (75)', '⑤业务价值 (92)', '⑧全栈价值 (88)', '⑨个性化价值 (92)'],
          summary: '前 3 屏贴底，④Magic Moment 后陡升 47 个点到 75（美学价值），⑤销售跳动卡再升一级到 92（从美学价值翻译为业务价值），⑨个性化样片 + YES,GROW 达到峰值。价值认知单向积累，几乎不回落。'
        },
        keyDesign: '⭐ AI Video 变体的核心节奏：⑤销售跳动卡是整个 OB 最聪明的一击——把"AI 出图"翻译为"销售结果"，直接回应"我用 Midjourney 也能做"的反对意见。配合④的多变体演示和⑥的多品类广度，让用户完成"产品图变美 → 销量上升"的逻辑闭环。'
      },
      milestones: [
        { idx: 1, label: '入场组合（Splash + 品牌口号 + 社证）',
          screenshots: [
            'screenshots/arvin-ai-video/showcase-shot/page1/f008.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page1/f026.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page1/f027.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page1/f030.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page1/f031.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page1/f035.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page1/f038.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page1/f043.jpg'
          ],
          primaryScreenshot: 'screenshots/arvin-ai-video/showcase-shot/page1/f008.jpg',
          emotion: 50, expectation: 62, value: 28,
          intent: '黑底连续叙事：Splash → "Arvin brings your X to life" 循环词动画 → 12M / 50M / 2025 Essential 三块奖章',
          tags: ['#brand_animation', '#cinematic_intro', '#animated_typography', '#social_proof_density', '#award_badge', '#att_strategic_timing'],
          text: 'arvin / Arvin brings your PRODUCT/BRAND/LOG/STORE to life / 12M Users / 2025 Essential AI Business App' },
        { idx: 2, label: '账号分叉',
          screenshots: ['screenshots/arvin-ai-video/showcase-shot/page2/f045.jpg'],
          primaryScreenshot: 'screenshots/arvin-ai-video/showcase-shot/page2/f045.jpg',
          emotion: 35, expectation: 58, value: 28,
          intent: '老用户分流，问句式降低决策压力',
          tags: ['#returning_user_branch'],
          text: 'Do you already have an Arvin account?' },
        { idx: 3, label: '意图问卷',
          screenshots: ['screenshots/arvin-ai-video/showcase-shot/page3/f049.jpg'],
          primaryScreenshot: 'screenshots/arvin-ai-video/showcase-shot/page3/f049.jpg',
          emotion: 55, expectation: 68, value: 35,
          intent: '⭐ 关键分叉点：用户在此选 "AI Video"',
          tags: ['#intent_quiz', '#variant_branching', '#feature_glimpse'],
          text: 'What brings you here? → AI Video' },
        { idx: 4, label: 'BEFORE→AFTER 多变体演示',
          screenshots: [
            'screenshots/arvin-ai-video/showcase-shot/page4/f075.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page4/f079.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page4/f082.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page4/f085.jpg'
          ],
          primaryScreenshot: 'screenshots/arvin-ai-video/showcase-shot/page4/f082.jpg',
          emotion: 85, expectation: 82, value: 75,
          intent: '⭐⭐ Magic Moment——同一个产品（Citravive 洗面奶）变身多个广告大片（橙色柠檬版 / 海滩版 / 多场景），展示"一键多版本"',
          tags: ['#magic_moment', '#before_after', '#instant_value', '#multi_variant', '#scene_diversity'],
          text: '（Citravive 洗面奶 → 橙色柠檬广告 / 海滩广告 等多版本）' },
        { idx: 5, label: '销售跳动 / Boost Your Sales',
          screenshots: [
            'screenshots/arvin-ai-video/showcase-shot/page5/f102.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page5/f105.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page5/f106.jpg'
          ],
          primaryScreenshot: 'screenshots/arvin-ai-video/showcase-shot/page5/f102.jpg',
          emotion: 90, expectation: 86, value: 92,
          intent: '⭐⭐⭐ 价值翻译核心一击——把美图翻译为销售数字（Sold 71→100+ 飘心动画），处理"我用 Midjourney 也能做"的最大反对意见',
          tags: ['#business_outcome', '#mock_commerce_card', '#animated_engagement', '#objection_handler'],
          text: 'Boost Your Sales Instantly / Sold 71→100+ / Buy now' },
        { idx: 6, label: '模板瀑布 / Tons of Templates',
          screenshots: [
            'screenshots/arvin-ai-video/showcase-shot/page6/f115.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page6/f120.jpg'
          ],
          primaryScreenshot: 'screenshots/arvin-ai-video/showcase-shot/page6/f120.jpg',
          emotion: 70, expectation: 86, value: 86,
          intent: '多品类样片瀑布，让所有品类用户都能找到"我"',
          tags: ['#category_breadth', '#waterfall_gallery'],
          text: 'Tons of Templates For Every Product' },
        { idx: 7, label: '品类问卷',
          screenshots: ['screenshots/arvin-ai-video/showcase-shot/page7/f129.jpg'],
          primaryScreenshot: 'screenshots/arvin-ai-video/showcase-shot/page7/f129.jpg',
          emotion: 55, expectation: 82, value: 78,
          intent: '第 2 道意图问卷：绑定品类，为后续个性化样片蓄势',
          tags: ['#category_quiz', '#personalization_setup'],
          text: 'What product do you want to showcase? Food / Clothes / Jewelry...' },
        { idx: 8, label: 'All-in-One AI Business Suite',
          screenshots: [
            'screenshots/arvin-ai-video/showcase-shot/page8/f153.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page8/f156.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page8/f160.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page8/f163.jpg'
          ],
          primaryScreenshot: 'screenshots/arvin-ai-video/showcase-shot/page8/f160.jpg',
          emotion: 72, expectation: 92, value: 88,
          intent: '⭐ 从单点功能扩到全栈套件——工具瓦片滚动展示 + "All the AI tools you need" 文案',
          tags: ['#all_in_one_narrative', '#feature_mosaic', '#scope_expansion'],
          text: 'All-in-One AI Business Suite' },
        { idx: 9, label: '2025 Essential 个性化 + YES,GROW',
          screenshots: [
            'screenshots/arvin-ai-video/showcase-shot/page9/f174.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page9/f180.jpg',
            'screenshots/arvin-ai-video/showcase-shot/page9/f183.jpg'
          ],
          primaryScreenshot: 'screenshots/arvin-ai-video/showcase-shot/page9/f180.jpg',
          emotion: 92, expectation: 91, value: 92,
          intent: '⭐⭐ 决策催化峰值——2025 Essential 奖章复现 + 个性化品类样片 + YES,LET\'S GROW! CTA',
          tags: ['#personalized_showcase', '#award_callback', '#emotional_cta', '#growth_framing', '#decision_peak'],
          text: '2025 Essential AI Business App / 50+ Million Images Generated / Ready to Boost Your Business Now? / YES, LET\'S GROW!' },
        { idx: 10, label: 'Paywall（Hero 循环）',
          screenshots: [
            'screenshots/arvin-ai-video/showcase-shot/paywall/f187.jpg',
            'screenshots/arvin-ai-video/showcase-shot/paywall/f190.jpg',
            'screenshots/arvin-ai-video/showcase-shot/paywall/f196.jpg'
          ],
          primaryScreenshot: 'screenshots/arvin-ai-video/showcase-shot/paywall/f187.jpg',
          emotion: 80, expectation: 90, value: 92,
          intent: '⭐ AI Video 变体专属 Paywall——Hero 循环切换 AFTER 样片（柠檬广告/Zingers/西瓜冰沙）；权益顺序 "Unlimited AI Backgrounds" 提到第一位',
          tags: ['#paywall_callback', '#dynamic_hero', '#variant_specific_paywall', '#sustained_persuasion', '#unlimited_perception', '#price_granularity', '#anchor_pricing', '#scarcity_savings'],
          text: 'Sell Smarter with Pro / Unlimited AI Backgrounds（位列第一）/ Yearly $39.99 (Save 91%) / Continue →' }
      ]
      },
      // ─────── AI Model 变体（按用户实测整理，12 个页面 + 多截图模型）───────
      {
        key: 'ai-model',
        name: 'AI Model',
        desc: '意图问卷选 "AI Product Model" 后的子流程；OB 推「时尚模特上身」',
        videoUrl: 'videos/arvin-ai-model.mp4',
        videoDuration: 132,
        overview: {
          emotionPattern: {
            shape: '尖峰型 ⛰️⛰️⛰️⛰️（4 个峰）',
            peaks: ['⑤Choose Model + AFTER 多版本 (88)', '⑥销售跳动 (90)', '⑪YES,GROW (90)', '⑫Paywall (80)'],
            valleys: ['②账号分叉 (35)', '⑨品类问卷 (55)'],
            summary: '12 个页面节奏：⑤magic moment + ⑥销售跳动连续两个高峰（情绪冲击 + 业务结果一击），⑪决策催化峰值。中间过渡屏（②/⑨）情绪略低但起到"重整旗鼓"作用。'
          },
          expectationPattern: {
            shape: '阶梯型 + 个性化拐点 📈',
            climb: ['①入场组合 (62)', '⑤Choose Model 互动 (85)', '⑦Cross-sell (86)', '⑩全套工具 (92)'],
            summary: '①入场组合（splash + 品牌口号 + 社证）累计抬升到 62，⑤Choose Model 高互动把预期推到 85（"AI 为我专属定制"），⑦Cross-sell 暗示一个订阅多功能 → ⑩全套工具达到顶部平台。'
          },
          valuePattern: {
            shape: '渐进型 + 高交互定制感 📊',
            escalation: ['④AFTER 模特 (70)', '⑤Choose Model 定制 (80)', '⑥销售跳动 (92)', '⑧Models 多用途 (87)', '⑪YES,GROW (92)'],
            summary: 'AFTER 模特演示给到 70 分美学价值，Choose Model 互动推到 80（用户参与定制），⑥销售跳动卡把价值翻译为销售数字（92 顶峰），⑪个性化样片 + YES,GROW 再次封顶。'
          },
          keyDesign: '⭐ AI Model 变体三个独特设计：(1) Choose Model 高互动让用户参与定制（IKEA 效应）；(2) ⑥销售跳动卡 "Women\'s Brown Jacket Sold 54+" 把模特照翻译为销售结果；(3) Paywall 变体化——权益清单 "Unlimited On-Model Photos" 提到第一位，hero 是模特上身。'
        },
        milestones: [
          { idx: 1, label: '入场组合（Splash + 品牌口号 + 社证）',
            screenshots: [
              'screenshots/arvin-ai-model/showcase-shot/page1/f008.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page1/f026.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page1/f027.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page1/f030.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page1/f031.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page1/f035.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page1/f038.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page1/f043.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ai-model/showcase-shot/page1/f008.jpg',
            emotion: 50, expectation: 62, value: 28,
            intent: '黑底连续叙事：Splash → "Arvin brings your X to life" 循环词动画 → 12M / 50M / 2025 Essential 三块奖章。8 张截图捕捉到 splash + 多个循环词状态 + 多块奖章',
            tags: ['#brand_animation', '#cinematic_intro', '#animated_typography', '#social_proof_density', '#award_badge', '#att_strategic_timing'],
            text: 'arvin / Arvin brings your PRODUCT/BRAND/LOG/STORE to life / 12M Users / 2025 Essential AI Business App' },
          { idx: 2, label: '账号分叉',
            screenshots: ['screenshots/arvin-ai-model/showcase-shot/page2/f045.jpg'],
            primaryScreenshot: 'screenshots/arvin-ai-model/showcase-shot/page2/f045.jpg',
            emotion: 35, expectation: 58, value: 28,
            intent: '老用户分流，问句式降低决策压力',
            tags: ['#returning_user_branch'],
            text: 'Do you already have an Arvin account?' },
          { idx: 3, label: '意图问卷',
            screenshots: ['screenshots/arvin-ai-model/showcase-shot/page3/f049.jpg'],
            primaryScreenshot: 'screenshots/arvin-ai-model/showcase-shot/page3/f049.jpg',
            emotion: 55, expectation: 68, value: 35,
            intent: '⭐ 关键分叉点：用户在此选 "AI Product Model"，OB 进入本变体',
            tags: ['#intent_quiz', '#variant_branching', '#feature_glimpse'],
            text: 'Welcome to Arvin / What brings you here? → AI Product Model' },
          { idx: 4, label: 'AFTER 模特演示 #1',
            screenshots: [
              'screenshots/arvin-ai-model/showcase-shot/page4/f061.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page4/f064.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page4/f068.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ai-model/showcase-shot/page4/f061.jpg',
            emotion: 80, expectation: 80, value: 70,
            intent: '⭐⭐ Magic Moment 起步——立即用模特上身展示，3 张连续帧展示模特不同姿态/角度。从抽象产品图直接跳到"穿在真人身上"的视觉冲击',
            tags: ['#magic_moment', '#variant_specific', '#instant_value'],
            text: '（蓝发/棕发模特身着棕色皮夹克 + 白色背心）' },
          { idx: 5, label: 'Choose Model + AFTER 多版本',
            screenshots: [
              'screenshots/arvin-ai-model/showcase-shot/page5/f075.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page5/f078.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page5/f080.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page5/f085.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ai-model/showcase-shot/page5/f078.jpg',
            emotion: 88, expectation: 85, value: 80,
            intent: '⭐⭐⭐ 高互动峰——下方出现 "Choose the model you like" 4 张脸，用户主动选脸；上方同步展示对应模特的多版本上身效果。把"被动观众"切换为"参与定制者"，触发 IKEA 效应',
            tags: ['#variant_specific', '#user_interaction', '#personalization_in_demo', '#multi_variant'],
            text: 'Choose the model you like / (4 张模特脸缩略图)' },
          { idx: 6, label: '销售跳动 / Boost Your Sales',
            screenshots: [
              'screenshots/arvin-ai-model/showcase-shot/page6/f092.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page6/f096.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ai-model/showcase-shot/page6/f096.jpg',
            emotion: 90, expectation: 86, value: 92,
            intent: '⭐⭐⭐ 业务结果一击——同件产品包装成电商列表卡，"Women\'s Brown Jacket $80 Sold 54+" + 飘心动画 + Buy now。把 AI 模特照价值翻译为销售数字，处理"我用 Midjourney 也能做"反对意见',
            tags: ['#business_outcome', '#mock_commerce_card', '#animated_engagement', '#objection_handler'],
            text: 'Boost Your Sales Instantly / Women\'s Brown Jacket $80 Sold 54+ / Buy now' },
          { idx: 7, label: 'Cross-sell Ghost Mannequin',
            screenshots: [
              'screenshots/arvin-ai-model/showcase-shot/page7/f104.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page7/f109.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page7/f113.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page7/f116.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ai-model/showcase-shot/page7/f109.jpg',
            emotion: 68, expectation: 86, value: 82,
            intent: '价值扩展——展示另一个功能：Studio-Style Ghost Mannequin。让用户感觉"一个订阅解锁多个功能"',
            tags: ['#scope_expansion', '#cross_sell', '#variant_specific'],
            text: '蓝色连帽衫 ghost 演示 / Studio-Style Ghost Mannequin' },
          { idx: 8, label: 'Models for Showcasing 多用途',
            screenshots: [
              'screenshots/arvin-ai-model/showcase-shot/page8/f121.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page8/f124.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page8/f127.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page8/f129.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page8/f132.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page8/f135.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page8/f139.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page8/f147.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page8/f148.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ai-model/showcase-shot/page8/f135.jpg',
            emotion: 75, expectation: 90, value: 87,
            intent: '⭐ "Models for Showcasing X" 系列展示——9 张截图覆盖 Rings、Earrings、Sunglasses 等多个用途。按"用途分类"而非"品类分类"，让用户看到模特功能可以套用到任何配饰品类',
            tags: ['#category_breadth', '#use_case_showcase', '#variant_specific', '#waterfall_gallery'],
            text: 'Models for Showcasing Rings / Earrings / Sunglasses ...' },
          { idx: 9, label: '品类问卷',
            screenshots: ['screenshots/arvin-ai-model/showcase-shot/page9/f154.jpg'],
            primaryScreenshot: 'screenshots/arvin-ai-model/showcase-shot/page9/f154.jpg',
            emotion: 55, expectation: 82, value: 78,
            intent: '第 2 道意图问卷：绑定品类，副标"Arvin will tailor the model and scene to make your product shine"（变体专属副标，明确提及 model）',
            tags: ['#category_quiz', '#personalization_setup', '#variant_specific'],
            text: 'What product do you want to showcase? Clothes / Jewelry / Shoes & Bags / Beauty / Home / Other' },
          { idx: 10, label: 'All-in-One AI Business Suite',
            screenshots: [
              'screenshots/arvin-ai-model/showcase-shot/page10/f163.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page10/f166.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page10/f170.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page10/f174.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ai-model/showcase-shot/page10/f170.jpg',
            emotion: 72, expectation: 92, value: 88,
            intent: '⭐ 从单点功能扩到全栈套件——4 张截图展示工具瓦片：Logo Design / SVG Converter / AI Photo Background / 还有更多',
            tags: ['#all_in_one_narrative', '#feature_mosaic', '#scope_expansion'],
            text: 'AI Logo Design / SVG Converter / AI Photo Background / All-in-One AI Business Suite' },
          { idx: 11, label: '2025 Essential 个性化 + YES,GROW',
            screenshots: [
              'screenshots/arvin-ai-model/showcase-shot/page11/f182.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page11/f188.jpg',
              'screenshots/arvin-ai-model/showcase-shot/page11/f195.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ai-model/showcase-shot/page11/f188.jpg',
            emotion: 90, expectation: 91, value: 92,
            intent: '⭐⭐ 决策催化峰值——2025 Essential 奖章复现 + 个性化品类样片 + YES,LET\'S GROW! CTA。把支付决策包装为成长决策',
            tags: ['#personalized_showcase', '#award_callback', '#emotional_cta', '#growth_framing', '#decision_peak'],
            text: '2025 Essential AI Business App / 50+ Million Images Generated / Ready to Boost Your Business Now? / YES, LET\'S GROW!' },
          { idx: 12, label: 'Paywall（Hero 循环）',
            screenshots: [
              'screenshots/arvin-ai-model/showcase-shot/paywall/f201.jpg',
              'screenshots/arvin-ai-model/showcase-shot/paywall/f204.jpg',
              'screenshots/arvin-ai-model/showcase-shot/paywall/f210.jpg',
              'screenshots/arvin-ai-model/showcase-shot/paywall/f213.jpg',
              'screenshots/arvin-ai-model/showcase-shot/paywall/f217.jpg',
              'screenshots/arvin-ai-model/showcase-shot/paywall/f219.jpg',
              'screenshots/arvin-ai-model/showcase-shot/paywall/f225.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ai-model/showcase-shot/paywall/f201.jpg',
            emotion: 80, expectation: 90, value: 92,
            intent: '⭐ Paywall 变体化——Hero 是模特上身图（不是产品图）；权益清单 "Unlimited On-Model Photos" 提到第一位。7 张截图覆盖 hero 循环切换的不同样片',
            tags: ['#paywall_callback', '#dynamic_hero', '#variant_specific_paywall', '#benefit_reordering', '#sustained_persuasion', '#unlimited_perception', '#price_granularity', '#anchor_pricing', '#scarcity_savings'],
            text: 'Sell Smarter with Pro / Unlimited On-Model Photos（位列第一）/ Yearly $39.99 (Save 91%) / Continue →' }
        ]
      },

      // ─────── Ghost Mannequin 变体（按用户实测整理，11 个页面 + 多截图模型）───────
      {
        key: 'ghost-mannequin',
        name: 'Ghost Mannequin',
        desc: '意图问卷选 "Ghost Mannequin" 后的子流程；OB 推「假人移除 / 立体悬浮」',
        videoUrl: 'videos/arvin-ghost-mannequin.mp4',
        videoDuration: 111,
        overview: {
          emotionPattern: {
            shape: '尖峰型 ⛰️⛰️⛰️⛰️（4 个峰）',
            peaks: ['④BEFORE→Ghost (82)', '⑥销售跳动 (90)', '⑦Models 多用途 (75)', '⑩YES,GROW (92)'],
            valleys: ['⑧品类问卷 (55)'],
            summary: '11 个页面节奏：④BEFORE 衣架→AFTER Ghost（紫色辉光扫描）+ ⑥销售跳动卡（与 AI Model / AI Video 共享同款）连续两个高峰，⑦Models for Showcasing X 扩展使用想象，⑩YES,GROW 决策催化峰值。比 AI Model 少了"Choose Model"高互动峰，但保留了"业务结果一击" + cross-sell 路径。'
          },
          expectationPattern: {
            shape: '阶梯型 📈',
            climb: ['①入场组合 (62)', '④AFTER ghost (80)', '⑤Cross-sell (86)', '⑨全套工具 (92)'],
            summary: '与 AI Model 路径相同，⑤Cross-sell AI Model 让用户看到订阅打包价值。⑨All-in-One 后预期达到 92 高位平台。'
          },
          valuePattern: {
            shape: '渐进型 📊',
            escalation: ['④AFTER ghost (72)', '⑤Cross-sell (82)', '⑥销售跳动 (92)', '⑦Models 多用途 (87)', '⑩个性化 (92)'],
            summary: '价值感知爬升与 AI Model 接近：④AFTER 给到 72 美学价值，⑤Cross-sell 推到 82，⑥销售跳动卡把价值翻译为销售数字（92 顶峰），⑩个性化样片再次封顶。'
          },
          keyDesign: '⭐ Ghost Mannequin 变体的核心差异：BEFORE 用真实办公场景（衣架 + 桌椅背景 + 紫色辉光特效）模拟"扫描转换"过程。⑥销售跳动卡与 AI Model 完全共享（同款 Women\'s Brown Jacket Sold 54+），说明 Arvin 把"业务结果一击"作为所有变体的通用设计。Paywall 与 AI Model 共享 On-Model 优先版本。'
        },
        milestones: [
          { idx: 1, label: '入场组合（Splash + 品牌口号 + 社证）',
            screenshots: [
              'screenshots/arvin-ghost-mannequin/showcase-shot/page1/f008.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page1/f026.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page1/f027.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page1/f030.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page1/f031.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page1/f035.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page1/f038.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page1/f043.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ghost-mannequin/showcase-shot/page1/f008.jpg',
            emotion: 50, expectation: 62, value: 28,
            intent: '黑底连续叙事：Splash → "Arvin brings your X to life" 循环词 → 三块奖章（共享）',
            tags: ['#brand_animation', '#cinematic_intro', '#animated_typography', '#social_proof_density', '#award_badge', '#att_strategic_timing'],
            text: 'arvin / Arvin brings your PRODUCT/BRAND/LOG/STORE to life / 12M Users / 2025 Essential' },
          { idx: 2, label: '账号分叉',
            screenshots: ['screenshots/arvin-ghost-mannequin/showcase-shot/page2/f045.jpg'],
            primaryScreenshot: 'screenshots/arvin-ghost-mannequin/showcase-shot/page2/f045.jpg',
            emotion: 35, expectation: 58, value: 28,
            intent: '老用户分流（共享）',
            tags: ['#returning_user_branch'],
            text: 'Do you already have an Arvin account?' },
          { idx: 3, label: '意图问卷',
            screenshots: ['screenshots/arvin-ghost-mannequin/showcase-shot/page3/f049.jpg'],
            primaryScreenshot: 'screenshots/arvin-ghost-mannequin/showcase-shot/page3/f049.jpg',
            emotion: 55, expectation: 68, value: 35,
            intent: '⭐ 用户在此选 "Ghost Mannequin"',
            tags: ['#intent_quiz', '#variant_branching'],
            text: 'What brings you here? → Ghost Mannequin' },
          { idx: 4, label: 'BEFORE 衣架 → AFTER Ghost',
            screenshots: [
              'screenshots/arvin-ghost-mannequin/showcase-shot/page4/f057.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page4/f058.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page4/f062.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page4/f063.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page4/f067.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page4/f070.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ghost-mannequin/showcase-shot/page4/f062.jpg',
            emotion: 82, expectation: 80, value: 72,
            intent: '⭐⭐ Magic Moment——真实办公场景：连帽衫挂在衣架上 + 紫色辉光"扫描"特效，立刻变身无人撑着的立体悬浮 ghost mannequin。6 张截图覆盖完整扫描→转换→定型过程',
            tags: ['#magic_moment', '#variant_specific', '#problem_anchor', '#real_scene_authenticity', '#before_after'],
            text: '（蓝色连帽衫挂衣架 → 紫色辉光扫过 → Studio-Style Ghost Mannequin 立体悬浮）' },
          { idx: 5, label: 'Cross-sell AI Model',
            screenshots: [
              'screenshots/arvin-ghost-mannequin/showcase-shot/page5/f075.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page5/f078.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page5/f080.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page5/f085.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ghost-mannequin/showcase-shot/page5/f078.jpg',
            emotion: 72, expectation: 86, value: 82,
            intent: '价值扩展——展示 AI Model 功能（棕色夹克 + Choose the model 4 张脸）。让用户感受"订阅一个解锁两个功能"',
            tags: ['#scope_expansion', '#cross_sell', '#variant_specific'],
            text: '（棕色夹克 + Choose the model you like）' },
          { idx: 6, label: '销售跳动 / Boost Your Sales',
            screenshots: [
              'screenshots/arvin-ghost-mannequin/showcase-shot/page6/f092.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page6/f096.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ghost-mannequin/showcase-shot/page6/f096.jpg',
            emotion: 90, expectation: 86, value: 92,
            intent: '⭐⭐⭐ 业务结果一击——同款销售卡 "Women\'s Brown Jacket $80 Sold 54+" + 飘心动画 + Buy now。所有 3 个变体共享这个业务价值翻译屏（包括 Ghost Mannequin），证明这是 Arvin OB 设计的核心标志',
            tags: ['#business_outcome', '#mock_commerce_card', '#animated_engagement', '#objection_handler'],
            text: 'Boost Your Sales Instantly / Women\'s Brown Jacket $80 Sold 54+ / Buy now' },
          { idx: 7, label: 'Models for Showcasing 多用途',
            screenshots: [
              'screenshots/arvin-ghost-mannequin/showcase-shot/page7/f121.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page7/f124.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page7/f127.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page7/f129.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page7/f132.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page7/f135.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page7/f139.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page7/f147.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page7/f148.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ghost-mannequin/showcase-shot/page7/f135.jpg',
            emotion: 75, expectation: 90, value: 87,
            intent: '⭐ "Models for Showcasing X" 系列：Rings / Earrings / Sunglasses / Shoes 等多用途展示。9 张截图按"用途分类"而非"品类分类"',
            tags: ['#category_breadth', '#use_case_showcase', '#variant_specific', '#waterfall_gallery'],
            text: 'Models for Showcasing Rings / Earrings / Sunglasses / Shoes ...' },
          { idx: 8, label: '品类问卷',
            screenshots: ['screenshots/arvin-ghost-mannequin/showcase-shot/page8/f154.jpg'],
            primaryScreenshot: 'screenshots/arvin-ghost-mannequin/showcase-shot/page8/f154.jpg',
            emotion: 55, expectation: 82, value: 78,
            intent: '第 2 道意图问卷：绑定品类，副标"tailor the model and scene"',
            tags: ['#category_quiz', '#personalization_setup', '#variant_specific'],
            text: 'What product do you want to showcase?' },
          { idx: 9, label: 'All-in-One AI Business Suite',
            screenshots: [
              'screenshots/arvin-ghost-mannequin/showcase-shot/page9/f163.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page9/f166.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page9/f170.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page9/f174.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ghost-mannequin/showcase-shot/page9/f170.jpg',
            emotion: 72, expectation: 92, value: 88,
            intent: '从单点功能扩到全栈',
            tags: ['#all_in_one_narrative', '#feature_mosaic', '#scope_expansion'],
            text: 'All-in-One AI Business Suite' },
          { idx: 10, label: '2025 Essential + YES,GROW',
            screenshots: [
              'screenshots/arvin-ghost-mannequin/showcase-shot/page10/f182.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page10/f188.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/page10/f195.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ghost-mannequin/showcase-shot/page10/f188.jpg',
            emotion: 92, expectation: 91, value: 92,
            intent: '⭐⭐ 决策催化峰值',
            tags: ['#personalized_showcase', '#award_callback', '#emotional_cta', '#growth_framing', '#decision_peak'],
            text: '2025 Essential AI Business App / YES, LET\'S GROW!' },
          { idx: 11, label: 'Paywall（Hero 循环）',
            screenshots: [
              'screenshots/arvin-ghost-mannequin/showcase-shot/paywall/f201.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/paywall/f204.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/paywall/f210.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/paywall/f213.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/paywall/f217.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/paywall/f219.jpg',
              'screenshots/arvin-ghost-mannequin/showcase-shot/paywall/f225.jpg'
            ],
            primaryScreenshot: 'screenshots/arvin-ghost-mannequin/showcase-shot/paywall/f201.jpg',
            emotion: 80, expectation: 90, value: 92,
            intent: '⭐ Paywall 与 AI Model 共享同一套版本——Hero 模特图 + 权益 On-Model 优先（说明 Arvin 把"服装类变体"打包为同套 Paywall）',
            tags: ['#paywall_callback', '#dynamic_hero', '#variant_specific_paywall', '#benefit_reordering', '#sustained_persuasion', '#unlimited_perception', '#price_granularity', '#anchor_pricing', '#scarcity_savings'],
            text: 'Sell Smarter with Pro / Unlimited On-Model Photos（位列第一）' }
        ]
      }
      ]
    },

    l4: {
      entry: '品牌动画',
      socialProofTypes: ['数字 (12M users / 50M images)', '奖章 (2025 Essential)'],
      magicMomentScreenIdx: 7,
      magicMomentTiming: '约第 39 秒',
      personalizationCollection: 2,
      personalizationDisplay: true,
      paywallType: '软墙（左上角可见透明 X 关闭按钮）',
      pricingTiers: 2,
      freeTrial: false,
      defaultPlan: '年订',
      closeRetention: '无（点 X 直接关闭，不挽留、不弹折扣、不二次劝说）',
      restoreLocation: '右上',
      continueClicks: 6,
      sunkCostDesign: true,
      attDialog: '在第 3 屏社会证明时触发'
    },

    l5: {
      // 共享字段（所有变体的 Paywall 一致的部分）
      title: 'Sell Smarter with Pro',
      subtitle: 'Elevate your brand with studio-grade visuals',
      ctaText: 'Continue →',
      ctaDesign: '渐变粉橙黄大按钮，箭头暗示前进',
      defaultSelectedPlan: 'Yearly',
      priceGranularity: '$0.77/week (折算)',
      anchorStrategy: 'Weekly $8.99 作为价格锚，让 Yearly 看着便宜；Save 91% 黄色徽章视觉锚定',
      legalDisclaimer: '底部小字，方案切换时金额动态更新（合规细节扎实）',
      mathCheck: '$8.99 × 52 = $467.48 vs $39.99 yearly = 91.4% 折扣，与 "Save 91%" 完全匹配',
      iapMapping: '对应 IAP 清单的 "Arvin AI Logo Maker Pro Yearly $39.99" + "Arvin Pro Weekly $8.99"（混合销售两条产品线的订阅）',

      // ⭐ 多版本 Paywall（Arvin 把 5 个变体打包成 2 组用不同 Paywall）
      versions: [
        {
          key: 'visual-transform',
          name: '视觉转换组',
          appliesTo: 'AI Video / AI Background / 其他视觉转换变体',
          heroType: '动态切换 AI 样片库',
          heroDescription: '柠檬广告 / Zingers 薯片 / 西瓜冰沙 等转化后的产品样片循环切换',
          benefits: [
            { text: 'Unlimited AI Backgrounds', note: '⭐ 提到第一位（变体专属重排）' },
            { text: 'Unlimited On-Model Photos', note: '第 2 个 Unlimited' },
            { text: 'Full Access to All AI Tools', note: 'Full Access 解锁全栈' },
            { text: '5 AI Videos Every Week', note: '唯一带数量限制，用 "Every Week" 软化为频次价值' }
          ],
          screenshots: [
            'screenshots/arvin-ai-video/showcase-shot/paywall/f187.jpg',
            'screenshots/arvin-ai-video/showcase-shot/paywall/f190.jpg',
            'screenshots/arvin-ai-video/showcase-shot/paywall/f196.jpg'
          ],
          primaryScreenshot: 'screenshots/arvin-ai-video/showcase-shot/paywall/f187.jpg'
        },
        {
          key: 'apparel',
          name: '服装类组',
          appliesTo: 'AI Model / Ghost Mannequin（穿戴类变体）',
          heroType: '动态切换 模特上身样片',
          heroDescription: '模特身着不同服装（迷彩裤 / 牛仔裤 / 礼服等）+ 蜡烛产品场景循环',
          benefits: [
            { text: 'Unlimited On-Model Photos', note: '⭐⭐ 提到第一位（变体专属重排——精准匹配用户兴趣）' },
            { text: 'Unlimited AI Backgrounds', note: '第 2 位' },
            { text: 'Full Access to All AI Tools', note: 'Full Access 解锁全栈' },
            { text: '5 AI Videos Every Week', note: '唯一带数量限制' }
          ],
          screenshots: [
            'screenshots/arvin-ai-model/showcase-shot/paywall/f201.jpg',
            'screenshots/arvin-ai-model/showcase-shot/paywall/f210.jpg',
            'screenshots/arvin-ai-model/showcase-shot/paywall/f217.jpg',
            'screenshots/arvin-ghost-mannequin/showcase-shot/paywall/f201.jpg'
          ],
          primaryScreenshot: 'screenshots/arvin-ai-model/showcase-shot/paywall/f201.jpg'
        }
      ],

      crossVersionInsight: '⭐⭐ 关键发现：Arvin 不是"一套 Paywall 给所有变体"，而是把 5 个变体打包成 2 组，每组用不同的 Paywall 版本——hero image 和权益清单顺序都做了变体化重排。On-Model Photos 在服装类组提到第一位，背景在视觉转换组提到第一位——精准匹配用户走完 OB 后最在意的权益。这是订阅设计教科书级别的细节。'
    },

    l6: {
      innovation: '把美学价值（BEFORE/AFTER）翻译为销售价值（"Boost Your Sales / Sold 100+" 飘心卡），直接处理"我自己用 Midjourney 也能做"的核心反对意见。这是整个 OB 最聪明的一手——把竞争维度从"出图能力"切换到"销售结果"，让 Midjourney/Sora 无法替代。⭐ 所有 3 个变体（AI Video / AI Model / Ghost Mannequin）都共享这屏销售卡，说明这是 Arvin OB 的核心设计标志。',
      contrarian: '⭐⭐ "尊重型转化"策略——软墙 Paywall（左上有透明 X 可直接关闭）+ 无 Free Trial + 无挽留弹窗 + 无折扣降级 offer。绝大多数 AI 订阅类应用都用"硬墙 + Free Trial + 关闭挽留再给折扣"的标准漏斗，Arvin 反其道而行——不挽留、不试用、不软介绍。赌的是 OB 90 秒的高密度说服力够强，配合 Save 91% 强折扣和 $0.77/week 颗粒化报价。这是把"OB 当作唯一武器"的策略：要么你在 90 秒里说服我，要么我转身就走，不给二次机会。',
      weakness: 'OB 完全没处理"数据安全疑虑"（用户产品图上传是否安全），这是奢侈品/医美/隐私敏感品类用户的核心顾虑。同时也未展示"生成可控性"——用户只看到成片，不知道能不能调，这会让重度自主权用户（资深设计师/品牌 owner）犹豫。再者，"无挽留弹窗"虽然体现尊重，但也意味着失去了一次低成本的二次转化机会（标准做法是关闭时弹"Special offer: 50% off first week"再挽回 5–10% 用户）。'
    }
  },

  // ════════════════════════════════════════════
  //  Impresso — AI Logo & Video Maker
  // ════════════════════════════════════════════
  {
    id: 'impresso',
    name: 'Impresso',
    vendor: 'Pixery Bilgi Teknolojileri',
    logo: 'screenshots/impresso/raw-dedup-t7/f030.jpg',
    category: 'AI Logo & Video Maker / 多功能 AI 设计',
    targetMarket: '海外，主英语市场（仅英语本地化，但全球 100+ 国家苹果推荐）',
    analyzedAt: '2026-05-19',
    status: 'partial',
    pendingNote: 'L0–L6 已完成。L3 milestones 等待用户按 page 分组截图',

    l0: {
      appStoreId: '1330592794',
      appStoreUrl: 'https://apps.apple.com/us/app/impresso-video-logo-maker/id1330592794',
      appName: 'Impresso - Video & Logo Maker',
      appSubtitle: 'Graphic & Brand Design studio',
      developer: {
        name: 'Pixery Bilgi Teknolojileri',
        location: '土耳其 (Pixery A.Ş.)',
        strategy: 'AI 工具矩阵厂商',
        portfolio: [
          { name: 'Funimate', desc: 'Video & Motion Editor', launchedFirst: true },
          { name: 'Impresso', desc: 'AI Logo & Video Maker（本品）', current: true },
          { name: 'CloneAI', desc: 'AI Video Generator' },
          { name: 'Velomingo', desc: 'Velocity Edit Maker' },
          { name: 'Fling AI', desc: 'AI Character Roleplay' },
          { name: 'Ivy', desc: 'Professional Video Editor' },
          { name: 'AI Tattoo Art Generator', desc: 'AI 纹身设计' },
          { name: 'PixKid AI', desc: 'AI 儿童教育' }
        ],
        portfolioInsight: 'Pixery 是典型土耳其出海 AI 工具矩阵厂商（8+ 个活跃 app），与 IdeaLabs 类似。Funimate 是起家产品（视频编辑），后扩展到多个 AI 创作方向。Impresso 是其设计类旗舰。'
      },
      status: {
        currentVersion: '5.0',
        lastUpdated: 'Apr 28 (约 3 周前)',
        updateCadence: '每周 1-2 次大更新',
        changelogPattern: '⭐ Changelog 信息量高 — 每次更新都明确说"新增 X 功能"（如 AI Studio / Motion Control / Virtual Try-On / AI Influencer Tool）',
        contentMoatNote: '高频功能迭代是壁垒（短期推新 AI 工具速度比 Bazaart 快）',
        appSize: '127.3 MB',
        iosVersion: 'iOS 13.0+',
        ageRating: '4+',
        appStoreCategory: 'Photo & Video'
      },
      reception: {
        rating: 4.7,
        ratingsCount: '15K',
        ratingsCountNote: '（评分基数比 Bazaart 小 17 倍，但每周新功能上线带新评论）',
        languages: 1,
        languagesList: ['English'],
        marketCoverage: '⚠️ 仅英语，但苹果在 100+ 国家推荐（"Featured by Apple in more than 100 countries"）',
        editorsChoice: '✅ Featured by Apple in 100+ countries',
        platformSupport: 'iPhone / iPad / Mac / Apple Vision 全平台'
      },
      officialPositioning: {
        tagline: 'AI Logo Maker: Elevate your brand identity effortlessly with our new AI-powered Logo Maker.',
        onePager: 'Get noticed by transforming your photos/videos to stunning videos with no editing skills.',
        features: [
          { name: 'AI Logo Maker', desc: 'unique, professional logos in seconds' },
          { name: 'AI Studio (v5.0)', desc: '⭐ 新功能：a wide range of models and advanced options' },
          { name: 'AI Influencer Tool', desc: '用 AI 影响者推广产品' },
          { name: 'Virtual Try-On Tool', desc: 'Dress AI models with any outfit' },
          { name: 'AI Ad Maker', desc: 'TV-commercial–quality video ads' },
          { name: 'Templates 500+', desc: '专业模板，每周新增' },
          { name: 'Cutout / Magic Background / Animate Logos', desc: '抠图 / AI 背景 / Logo 动画' }
        ],
        crossCheck: 'OB 主推 AI Logo Maker（草莓甜甜圈店招牌），但 App Store 描述更宽泛——Impresso 是"全栈 AI 创作工具"，每月加新 AI 功能（Influencer / Try-On / Studio）。这种"高频上新"模式与 Arvin 类似但比 Bazaart 激进得多。'
      },
      iapList: [
        { name: 'PRO Video Editor - Yearly', price: '$49.99/year', group: 'PRO 年订', note: '主推（含 Free Trial）' },
        { name: 'PRO Video Editor - Yearly (高价)', price: '$99.99/year', group: 'PRO 年订', note: '动态定价' },
        { name: 'PRO Video Editor - Monthly', price: '$9.99/month', group: 'PRO 月订' },
        { name: 'PRO Video Editor - Monthly (高价)', price: '$14.99/month', group: 'PRO 月订', note: '动态定价' },
        { name: 'PRO Video Editor - Weekly', price: '$7.99/week', group: 'PRO 周订' },
        { name: 'Credit Pack 1', price: '$9.99 one-time', group: '消耗品', note: '不订阅按次充值' },
        { name: 'Credit Pack 3', price: '$24.99 one-time', group: '消耗品' }
      ],
      iapInsights: [
        '⭐ 复杂 SKU 矩阵：周/月/年 三档订阅 + Credit Pack 消耗品',
        '$49.99 vs $99.99 / $9.99 vs $14.99 同名 SKU 重复出现——明显动态定价 A/B 测试',
        'Credit Pack 消耗品系统是关键差异——用户可以"按次付费"使用 AI（与 Arvin 的纯订阅不同）',
        '✅ 完全无 IAA（纯 IAP + 消耗品）'
      ],
      privacy: {
        dataTracking: ['Purchases', 'Identifiers', 'Usage Data'],
        dataLinkedToYou: ['Purchases', 'Search History', 'Identifiers', 'Usage Data'],
        attBehavior: '⭐ ATT 弹窗在 OB 早期（约第 3 秒）就触发——比 Arvin 晚到第 3 屏的策略更激进，赌用户被 logo 演示吸引时一并同意'
      },
      strategicTakeaways: [
        'Pixery 是土耳其出海 AI 工具矩阵厂商（8+ 个 app），Funimate 起家',
        'Impresso 是其设计/营销旗舰产品，4.7 星 / 15K 评分 / 100+ 国家苹果推荐',
        '⚠️ 仅英语本地化（vs Bazaart 14 种语言），主打英语市场',
        '高频功能迭代（每周新 AI 工具：AI Studio / Influencer / Try-On）—— 短期推新最激进',
        'Credit-based 系统是与订阅互补的设计，覆盖薄付费用户'
      ]
    },

    l1: {
      businessModel: '订阅 (PRO) + 消耗品 (Credit Pack)，无 IAA',
      pricing: [
        { plan: 'PRO Yearly', price: '$49.99/year', perWeek: '$0.96/week', badge: 'Free Trial', default: true },
        { plan: 'PRO Monthly', price: '$9.99/month', anchor: true },
        { plan: 'PRO Weekly', price: '$7.99/week' }
      ],
      pricingNote: 'OB 内具体看到的 Paywall 待用户截图确认；可能用周订/月订做引流',
      freeTrial: true,
      freeTrialDuration: '估计 3-7 days（待 paywall 屏确认）',
      totalScreens: '~12-15 个页面（待用户分组确认）',
      targetUserProfile: '社媒创作者 / 中小企业主 / 营销人员（非专业设计师），需要快速出 logo+video+广告',
      profileSignals: [
        'OB 用 "donut shop" 真实小生意场景作 demo——目标小生意主',
        '副标 "Graphic & Brand Design studio"——明确品牌设计定位',
        '主推 AI Logo Maker + AI Ad Maker——营销/品牌用途',
        '英语本地化 + 苹果 100+ 国家推荐——主美/欧/英语市场',
        'AI Influencer Tool + Virtual Try-On 等"新潮"功能——针对年轻创作者'
      ]
    },

    l2: {
      beliefChain: {
        from: '我想给我的生意做品牌资产（logo / 广告 / 内容），但没设计/拍摄能力',
        to: '订阅 Impresso，让 AI 帮我把品牌从 0 到 1 立起来',
        narrative: '直接看到一个真实场景里的 logo（"AI 替你设计 logo"）→ 你输入品牌名我帮你做 → 还有更多功能（背景/广告/视频/动画）→ Free Trial 试试 → 升级 PRO 解锁全部'
      },
      objections: [
        { name: '效果疑虑', userVoice: 'AI 出的 logo 真的能用吗', handling: 'Magic Moment 用"草莓甜甜圈店招牌"真实场景演示——logo 出现在砖墙上的招牌里，告诉用户"这不是 PPT 设计稿，是能用的"', handledOn: ['Magic Moment'], strength: 'high' },
        { name: '操作疑虑', userVoice: '我会用吗', handling: '让用户输入品牌名 + 点击 Generate——只有两步操作，最简化', handledOn: ['Generate 互动'], strength: 'high' },
        { name: '功能单一疑虑', userVoice: 'Logo 之外还能做什么', handling: 'One App Endless Uses 屏列出 AI Logo / Magic Background / Remove Background / AI Ad Maker', handledOn: ['Feature grid'], strength: 'medium' },
        { name: '价格疑虑', userVoice: '$49.99/年贵吗', handling: 'Free Trial + 周订/月订/年订三档梯度 + Credit Pack 兜底', handledOn: ['Paywall'], strength: 'medium' },
        { name: '信任疑虑', userVoice: '是个野鸡 app 吗', handling: '苹果在 100+ 国家推荐（强证据但 OB 内是否展示待确认）', handledOn: ['—'], strength: 'low' }
      ],
      unhandledObjections: [
        '订阅与 Credit 体系如何配合（用户评论提到"trial 后 credits 不够用"——OB 内没有透明解释）',
        '生成质量 vs 信用消耗（评论提到"hallucinations 还要扣 credits"，但 OB 内宣传无瑕疵）',
        '⚠️ ATT 弹窗早期前置——可能在用户没建立信任时就被点 "Ask App Not to Track"，影响后续广告归因'
      ]
    },

    l3: {
      variants: [{
        key: 'main',
        name: '主流程',
        desc: '单流程 OB（未观察到明显意图分叉）',
        videoUrl: 'videos/impresso.mp4',
        videoDuration: 99,
        overview: {
          emotionPattern: {
            shape: '尖峰型 ⛰️⛰️（预估）',
            peaks: ['Strawberry Logo Magic Moment (80)', 'Generate 互动定制 (85)', 'Paywall Free Trial (75)'],
            valleys: ['ATT 弹窗 (40)'],
            summary: '（待用户分组确认）OB 节奏：直接 Magic Moment（草莓甜甜圈 logo 真实场景）→ 用户输入品牌名互动生成 → All-in-One 功能扩展 → Paywall。ATT 弹窗早期前置造成情绪小回落。'
          },
          expectationPattern: {
            shape: '阶梯型 📈',
            climb: ['Logo 真实场景 (65)', 'Generate 互动 (80)', 'All-in-One Feature Grid (90)'],
            summary: '（待用户分组确认）用"真实砖墙招牌"取代 PPT 设计稿，建立"AI logo 可用"的预期；互动 Generate 让用户主动参与；最后用 feature grid 扩展全栈预期。'
          },
          valuePattern: {
            shape: '互动型 📊（参与定制感）',
            escalation: ['Logo Magic Moment 美学价值 (70)', 'Generate 互动定制 (82)', 'All-in-One 全栈价值 (88)'],
            summary: '（待用户分组确认）与 Bazaart 类似——Impresso 也让用户参与互动（输入品牌名），但比 Bazaart 更轻量（一步生成 vs 完整编辑）。'
          },
          keyDesign: '⭐ Impresso 三个独特设计：(1) Magic Moment 用真实砖墙招牌取代 PPT 设计稿，"可用感"极强；(2) 用户输入品牌名互动 Generate，把 demo 转为定制；(3) ATT 弹窗早期前置（约第 3 秒），赌用户被 logo 吸引时一并同意——激进但可能反噬。'
        },
        milestones: []
      }]
    },

    l4: {
      entry: '直接 Magic Moment（真实场景 logo）',
      socialProofTypes: ['苹果 Featured by Apple in 100+ countries（OB 内是否展示待确认）'],
      magicMomentScreenIdx: 2,
      magicMomentTiming: '约第 8 秒',
      personalizationCollection: 1,
      personalizationDisplay: '⭐ 互动 Generate（用户输入品牌名 → 生成 logo）',
      paywallType: '软墙（待用户验证）',
      pricingTiers: 3,
      freeTrial: true,
      freeTrialDuration: '待 paywall 屏确认',
      defaultPlan: 'Yearly',
      closeRetention: '待用户验证',
      restoreLocation: '待用户验证',
      continueClicks: '估 4-5 次',
      sunkCostDesign: '中度（有用户互动参与）',
      attDialog: '⭐ 早期前置（约第 3 秒，OB 还没建立信任就弹）——与 Arvin 第 3 屏社证后才弹的策略完全相反'
    },

    l5: {
      title: '待用户截图 Paywall 屏后填',
      subtitle: '',
      ctaText: '待确认',
      defaultSelectedPlan: 'Yearly',
      priceGranularity: 'Yearly $49.99 折算 ~$0.96/week',
      anchorStrategy: '待 paywall 屏分析',
      iapMapping: 'PRO Video Editor Yearly $49.99 + Monthly $9.99 + Weekly $7.99',
      versions: [
        {
          key: 'main',
          name: 'PRO 主 Paywall',
          appliesTo: 'OB 末端，待用户截图后详填',
          heroType: '待确认',
          heroDescription: '待用户分组后填',
          benefits: [
            { text: 'Access to All Templates & Video Edit Features', note: 'PRO Video Editor 唯一披露的权益' }
          ],
          screenshots: [],
          primaryScreenshot: ''
        }
      ],
      crossVersionInsight: '待 paywall 截图分组后补充。Impresso 与 Bazaart 类似有 Free Trial，但具体多少天、是否多档 Paywall 待用户确认。'
    },

    l6: {
      innovation: '⭐ Magic Moment 用"真实场景"取代"设计稿"——草莓甜甜圈店的砖墙招牌让用户瞬间相信"AI logo 是可用的"。这比 Arvin 的 BEFORE/AFTER（设计稿对比）更深一层——直接给到"final 应用场景"的视觉证据。这种设计可以借鉴：你的 OB 演示中，不要只展示"AI 生成的图"，要展示"AI 图在实际场景里的样子"。',
      contrarian: '⭐ ATT 弹窗早期前置（OB 第 3 秒就弹）——绝大多数 app 等到信任建立后才弹（如 Arvin 第 3 屏社证时）。Impresso 反其道而行，赌"用户被 logo demo 吸引时不会注意到 ATT 弹窗的存在"。这是高风险高回报：要么用户被吸引一并同意，要么用户被打断而流失。配合"高频功能迭代 + Credit Pack 兜底"的组合拳，整体策略是"快速 + 激进"。',
      weakness: '⚠️ ATT 早期前置可能造成 OB 初期就流失部分用户（特别是隐私敏感的高质量用户）；OB 仅英语本地化（vs Bazaart 14 种语言），错失非英语市场；用户评论多次提到"Credit + Trial 配合复杂"、"难取消"、"AI 生成有 hallucinations 但仍扣 credits"——OB 体验和真实使用体验存在 gap；评分数仅 15K（vs Bazaart 257K，Arvin 118K），实际用户基础较小，部分依赖苹果推荐流量。'
    }
  },

  // ════════════════════════════════════════════
  //  Bazaart — AI Photo Editor / 单产品深耕
  // ════════════════════════════════════════════
  {
    id: 'bazaart',
    name: 'Bazaart',
    vendor: 'Bazaart Ltd.',
    logo: 'screenshots/bazaart/raw-dedup-t7/f010.jpg',
    category: 'AI Photo Editing / All-in-one Design',
    targetMarket: '海外全球，14 种语言（含华语/日韩/阿语）',
    analyzedAt: '2026-05-19',
    status: 'partial',
    pendingNote: 'L0–L6 已完成。L3 milestones 等待用户按 page 分组截图（参考 Arvin 的 showcase-shot/pageN 结构）',

    l0: {
      appStoreId: '515094775',
      appStoreUrl: 'https://apps.apple.com/us/app/bazaart-ai-photo-editor-design/id515094775',
      appName: 'Bazaart AI Photo Editor Design',
      appSubtitle: 'Remove background and objects',
      developer: {
        name: 'Bazaart Ltd.',
        location: '以色列 Haifa',
        strategy: '单产品深耕厂商',
        portfolio: [
          { name: 'Bazaart', desc: 'AI Photo Editor（本品）', current: true, launchedFirst: true },
          { name: 'Patternator', desc: 'Video Wallpapers' }
        ],
        portfolioInsight: '与 IdeaLabs 矩阵打法（多 app）相反，Bazaart Ltd. 是单产品深耕——10+ 年只做 Bazaart，从图片编辑器逐步演化到 AI 设计套件。这种路径更慢但壁垒更深。'
      },
      status: {
        currentVersion: '26.1.8',
        lastUpdated: '4 天前',
        updateCadence: '每 2 周更新一次（比 Arvin 每 4-5 天慢一半）',
        changelogPattern: 'Changelog 全部相同模板（"Design superpowers / Fresh content"），不透露真实新功能',
        contentMoatNote: '工具迭代 + 内容模板库共同形成壁垒',
        appSize: '163.6 MB',
        iosVersion: 'iOS 16.0+',
        ageRating: '4+',
        appStoreCategory: 'Photo & Video'
      },
      reception: {
        rating: 4.8,
        ratingsCount: '257K',
        ratingsCountNote: '（评分基数比 Arvin 大 ~2 倍，且评分更高）',
        languages: 14,
        languagesList: ['English', 'Arabic', 'French', 'German', 'Hebrew', 'Italian', 'Japanese', 'Korean', 'Portuguese', 'Russian', 'Simplified Chinese', 'Spanish', 'Traditional Chinese', 'Turkish'],
        marketCoverage: '覆盖海外全球，含目标的美国/日本/阿联酋（阿语）',
        editorsChoice: '✅ 苹果 Editors\' Choice（App Store 官方推荐）',
        platformSupport: 'iPhone / iPad / Mac / Apple Vision 全平台'
      },
      officialPositioning: {
        tagline: 'Bazaart is an easy-to-use AI photo editor, video editor, and design app. No design background needed.',
        onePager: 'Create fast for online selling, digital marketing, and social media. Get your design superpowers today!',
        features: [
          { name: 'Edit with AI', desc: 'change or replace anything with simple prompts' },
          { name: 'Remove background', desc: 'background remover for photos and videos' },
          { name: 'AI models', desc: 'create on-model product shots' },
          { name: 'AI video', desc: 'turn product photos into videos' },
          { name: 'Magic Background', desc: 'AI-generated scenes for products and portraits' },
          { name: 'AI Image / Restyle / Enhance / Expand / Lift', desc: '全栈 AI 工具集' }
        ],
        crossCheck: '官方描述非常全面（设计师工具 + AI 工具 + 内容模板），不像 Arvin 那样聚焦"AI Ads"——Bazaart 更像通用 photo editor + AI 工具集合。差异化定位"全栈设计 + AI"，而非"销售导向"'
      },
      iapList: [
        { name: 'Bazaart Premium Yearly', price: '$83.99/year', group: 'Premium 主订阅', note: '约 $7/月' },
        { name: 'Bazaart Premium Monthly', price: '$11.99/month', group: 'Premium 主订阅', note: '当前主推之一' },
        { name: 'Bazaart Premium 6-month', price: '$47.99/6 months', group: 'Premium 主订阅', note: '约 $7.99/月，"MOST POPULAR" + 3-day Free Trial' },
        { name: 'Bazaart Premium Photo Editing', price: '$4.99 one-time', group: '一次性买断', note: '锁定不愿订阅用户' },
        { name: 'Bazaart Super 12 months (OB 内观察)', price: '$83.99/year', group: 'Super 升级版', note: '"BEST VALUE"' },
        { name: 'Bazaart Super 3 months (OB 内观察)', price: '$59.99/3 months', group: 'Super 升级版' },
        { name: 'Bazaart Super 1 month (OB 内观察)', price: '$29.99/month', group: 'Super 升级版', note: '最低门槛' }
      ],
      iapInsights: [
        '主订阅 Premium：6 月 / 月 / 年三档 + 3-day Free Trial',
        '一次性买断 $4.99 锁定不愿订阅的用户（兜底）',
        'OB 第二个 paywall 卖 Super 升级版（$29.99/月）——分层订阅',
        '"Bazaart Premium Monthly $11.99" 在 IAP 列表中重复出现 ≥8 次，说明在做动态定价 A/B 测试',
        '✅ 完全无 IAA（纯 IAP + 一次性 + 升级版）'
      ],
      privacy: {
        dataTracking: ['Identifiers'],
        dataNotLinked: ['Location', 'Contact Info', 'User Content', 'Identifiers', 'Usage Data', 'Diagnostics'],
        attBehavior: 'OB 中未看到 ATT 弹窗，可能在后续 app 使用时弹'
      },
      strategicTakeaways: [
        'Bazaart Ltd. = 以色列单产品深耕厂商（与 IdeaLabs / Arvin 矩阵打法对照）',
        '"成熟头部应用"阶段：257K 评分 / 4.8 星 / Editors\' Choice / iPad+Mac+Vision 全平台',
        '迭代节奏 2 周一次（比 Arvin 慢一半），changelog 模板化（不透露细节）',
        '14 种语言 + 阿语 + 全平台支持，是面向专业用户的工具型 app',
        '复杂 SKU 矩阵：周/月/年三档 + 一次性 + Super 升级——精细化运营',
        '🔥 与 Arvin 完全相反：Free Trial + 双 paywall + Editors\' Choice 强社证 + 真实用户评价（有署名）——"压榨型转化"路线'
      ]
    },

    l1: {
      businessModel: '纯订阅 (IAP only, 无 IAA) + 一次性买断 $4.99 + Super 升级',
      pricing: [
        { plan: '6-month (Premium)', price: '$47.99/6 months', perWeek: '$7.99/month', badge: 'MOST POPULAR · 3 days free trial', default: true },
        { plan: 'Monthly (Premium)', price: '$11.99/month', anchor: true }
      ],
      pricingNote: 'OB 第二个 paywall 还展示 Super 版（$29.99–$83.99），是双层订阅设计',
      freeTrial: true,
      freeTrialDuration: '3 days',
      totalScreens: '~10-12 个页面（待用户分组确认）',
      targetUserProfile: '中小卖家 + 社媒创作者 + 设计师小白（含专业设计师），全栈设计需求用户',
      profileSignals: [
        'OB 第一屏问卷 "What would you use Bazaart for? Business / Side hustle / Personal / Other" → 直接分群',
        'App 副标 "Remove background and objects" → 核心吸引点是抠图',
        'iPad / Mac / Vision 全平台 → 指向专业用户',
        'Editors\' Choice + 257K 4.8 星 → 头部成熟工具用户基础',
        '14 种语言 + 阿语 → 海外全球市场（含中东）'
      ]
    },

    l2: {
      beliefChain: {
        from: '我想做出好看的图片/设计，但我没有设计技能',
        to: '订阅 Bazaart，我也能做出专业级设计 + 全栈 AI 工具',
        narrative: 'Magic Moment 演示（普通照片变身）→ 你的用途是什么 → 看，Apple 都说我好（Editors\' Choice）+ 500K 用户用 → 3 天免费试 → 你已经做出第一个作品（"Good work!"）→ 升级到 Super 解锁所有 AI'
      },
      objections: [
        { name: '替代品疑虑', userVoice: '我用 Photoshop / Canva / 系统编辑器都行', handling: '展示 AI 工具集（Edit with AI、Remove、AI Models、AI Video 等 10+ 工具），强调 "no design background needed"', handledOn: ['Magic Moment 屏'], strength: 'high' },
        { name: '信任疑虑', userVoice: '这是个野鸡 app 吗', handling: '⭐ "Editors\' Choice App Store" 苹果官方标签 + 500K+ 5-star reviews + 真实用户评价含署名（如 "Ava Mitchell"）', handledOn: ['Paywall #1'], strength: 'high', note: '社证密度高于 Arvin' },
        { name: '价格疑虑', userVoice: '$11.99/月不便宜', handling: '3-day Free Trial 软化决策 + 6 月套餐折合 $7.99/月 + 单次买断 $4.99 兜底', handledOn: ['Paywall #1'], strength: 'high' },
        { name: '效果疑虑', userVoice: 'AI 出图真好用吗', handling: '⭐ 让用户先体验编辑流程（"Good work!" 屏），再卖订阅。亲手做出作品比演示更有说服力', handledOn: ['Tutorial/Good Work 屏'], strength: 'high', note: '与 Arvin "演示 → 订阅"不同，这是"体验 → 订阅"' },
        { name: '技能疑虑', userVoice: '我没有设计背景', handling: '"No design background needed" 反复出现 + 用户评价 "I use this for everything, I bought the..."', handledOn: ['描述 / Paywall'], strength: 'medium' }
      ],
      unhandledObjections: [
        '订阅取消复杂度（评论里多次提到"乱扣费"，OB 内没有显式安抚）',
        'Premium 和 Super 的区别没在 OB 内充分解释——用户第一次看到第二个 paywall 可能困惑',
        '隐私 / 数据安全（用户上传产品图）——OB 未提'
      ]
    },

    l3: {
      variants: [{
        key: 'main',
        name: '主流程',
        desc: '单流程 OB（用户在问卷选 Business / Side hustle / Personal / Other 后内容大致一致）',
        videoUrl: 'videos/bazaart.mp4',
        videoDuration: 83,
        overview: {
          emotionPattern: {
            shape: '尖峰型 ⛰️⛰️⛰️（预估）',
            peaks: ['Magic Moment 直接开场 (75)', 'Good work 用户成就感 (88)', 'Paywall #1 Free Trial (80)'],
            valleys: ['意图问卷 (45)'],
            summary: '（待用户分组确认）OB 开场就是 Magic Moment（无 Splash 长入场），用户第一时间看到价值；中段让用户体验产品产生 Good work 成就感；Paywall 用 3-day Free Trial 软化决策——情绪曲线尖峰相对均匀。'
          },
          expectationPattern: {
            shape: '阶梯型 + Editors\' Choice 强证据 📈',
            climb: ['Magic Moment (60)', '问卷个性化 (70)', 'Editors\' Choice + 500K 5-star (90)'],
            summary: '（待用户分组确认）相比 Arvin 用 "12M users / 50M images"，Bazaart 用更高质量的社证（苹果官方推荐 + 真实用户评价含署名），预期建立更扎实。'
          },
          valuePattern: {
            shape: '体验型 📊（用户先做再付费）',
            escalation: ['Magic Moment 美学价值 (65)', '用户亲手做出 "Good work" (88)', 'Super 升级解锁所有 AI (92)'],
            summary: '（待用户分组确认）Bazaart 的价值路径独特：让用户先体验编辑流程产生"我能做到"的胜利感（IKEA 效应），再卖订阅。比"看演示"更有说服力。'
          },
          keyDesign: '⭐ Bazaart 三个独特设计：(1) 无 Splash 长入场，直接 Magic Moment，节省时间；(2) "产品体验 → 订阅" 而非 "演示 → 订阅"（让用户亲手编辑一次产生成就感）；(3) 双 paywall 分层（Premium 入门 → Super 进阶），先低门槛入坑再升级。'
        },
        milestones: []
      }]
    },

    l4: {
      entry: '直接 Magic Moment（无 Splash 长入场）',
      socialProofTypes: ['苹果 Editors\' Choice', '500K+ 5-star reviews', '真实用户评价含署名'],
      magicMomentScreenIdx: 1,
      magicMomentTiming: '约第 5 秒',
      personalizationCollection: 1,
      personalizationDisplay: '推测有（基于问卷选择影响后续内容）',
      paywallType: '软墙（待用户验证）',
      pricingTiers: 2,
      pricingTiersNote: '主 Paywall 2 档 + Super Paywall 3 档 = 总 5 档',
      freeTrial: true,
      freeTrialDuration: '3 days',
      defaultPlan: '6-month',
      closeRetention: '待用户验证',
      restoreLocation: '待用户验证',
      continueClicks: '估 3-4 次',
      sunkCostDesign: false,
      sunkCostNote: '路径较短（~80s），sunk cost 累积不如 Arvin（90s + 6 次 CONTINUE）',
      attDialog: 'OB 内未看到（可能在后续使用时弹）'
    },

    l5: {
      title: 'Get your design superpowers',
      subtitle: 'Unlock AI tools and content, save without watermark',
      ctaText: 'Try free for 3 days',
      ctaDesign: '渐变粉紫大按钮',
      defaultSelectedPlan: '6-month',
      priceGranularity: '$7.99/月（6 月套餐折算）',
      anchorStrategy: '1-month $11.99 作为锚价 + 6-month MOST POPULAR + 划掉原价 $71.99 显示折扣 $47.99',
      legalDisclaimer: '"3 days free, renews at $47.99 per 6 months · Cancel anytime."',
      mathCheck: '$11.99 × 6 = $71.99 vs $47.99 实付 = 33% 折扣（不如 Arvin 91% 激进，但更符合 mature 用户预期）',
      iapMapping: '对应 IAP 清单 "Bazaart Premium 6-month $47.99" 和 "Monthly $11.99"',
      versions: [
        {
          key: 'premium',
          name: 'Paywall #1 / Premium',
          appliesTo: '首个 paywall，OB 中段（~30s）出现',
          heroType: '上半部插画 + 紧扣"Design Superpowers"主题',
          heroDescription: '紫色超人女飞行插画 + "Get your design superpowers" 标题',
          benefits: [
            { text: 'Unlock AI tools and content', note: '一句话概括' },
            { text: 'save without watermark', note: '免水印' },
            { text: 'Editors\' Choice App Store 标签', note: '⭐ 强社证' },
            { text: '500K+ 5-star reviews + 真实用户评价含署名', note: '⭐ 比 Arvin 的"12M users"更高质量社证' }
          ],
          screenshots: ['screenshots/bazaart/raw-dedup-t7/f062.jpg'],
          primaryScreenshot: 'screenshots/bazaart/raw-dedup-t7/f062.jpg'
        },
        {
          key: 'super',
          name: 'Paywall #2 / Super 升级',
          appliesTo: '用户使用产品做出第一个作品后弹出（~75s）',
          heroType: '紫色 BAZAART SUPER 主题 + Premium/Super toggle',
          heroDescription: '紫色调强调 "Super" 进阶感',
          benefits: [
            { text: 'Everything in Premium', note: '继承所有' },
            { text: 'Unlock AI video', note: 'Super 独占' },
            { text: 'Create custom models', note: 'Super 独占' },
            { text: 'Generate in highest quality', note: 'Super 独占' },
            { text: '4x more AI usage', note: '⭐ 量化升级价值' }
          ],
          screenshots: ['screenshots/bazaart/raw-dedup-t7/f151.jpg'],
          primaryScreenshot: 'screenshots/bazaart/raw-dedup-t7/f151.jpg'
        }
      ],
      crossVersionInsight: '⭐⭐ Bazaart 采用**双层 Paywall 阶梯**策略：先用 Premium $7.99/月 + 3-day Free Trial 低门槛进入，体验后用户已经被锁定，再用 Super $29.99/月 升级转化高价值用户。这种"先入坑再升级"的策略比 Arvin"单 paywall 一次到位"更适合工具类（用户决策周期更长）。'
    },

    l6: {
      innovation: '⭐⭐⭐ "产品体验 → 订阅" 而非 "演示 → 订阅"——OB 中段让用户亲手编辑一张图（"Good work!" 完成提示），用 IKEA 效应（自己参与创造的更觉得有价值）取代纯演示。这比 Arvin 的"看 BEFORE→AFTER 演示"更深一层——用户已经 invested 自己的时间，订阅决策更自然。',
      contrarian: '⭐ "压榨型转化"完整漏斗——Free Trial + 双 paywall + Editors\' Choice 强社证 + 真实用户评价含署名（"Ava Mitchell"）+ 价格锚定（划掉 $71.99 显示 $47.99）。每个环节都用行业标准的转化最佳实践。和 Arvin 的"克制型转化"形成鲜明对照——Bazaart 把"转化漏斗最大化"作为设计目标。',
      weakness: '订阅取消复杂度高——评论里多次提到"乱扣费 / 难取消"，第一条用户评论甚至专门写如何申请退款。这反映 Bazaart 的"压榨型转化"策略在用户体验上有代价。Premium vs Super 的区别在 OB 内未充分解释（用户第一次看到 Super paywall 可能困惑）。隐私 / 数据安全 OB 未提（虽然实际数据隐私实践有 third-party tracking）。'
    }
  }
];

// ─────────────────────────────────────────────────────────────
//  设计模式 tag 词库
// ─────────────────────────────────────────────────────────────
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
  '#variant_branching':          { category: '个性化', desc: 'OB 流程按问卷分叉到不同子流程' },
  '#variant_specific':           { category: '个性化', desc: '仅该变体出现的设计' },

  // —— 全栈/广度类 ——
  '#all_in_one_narrative':       { category: '价值扩展', desc: '从单点功能扩到全栈套件叙事' },
  '#feature_mosaic':             { category: '价值扩展', desc: '功能瓦片墙背景滚动' },
  '#scope_expansion':            { category: '价值扩展', desc: '主动扩大用户对产品的预期' },

  // —— 决策催化 ——
  '#emotional_cta':              { category: '决策催化', desc: '情绪化 CTA 措辞（YES! / Let\'s Grow）' },
  '#growth_framing':             { category: '决策催化', desc: '把支付决策包装为成长决策' },
  '#decision_peak':              { category: '决策催化', desc: '情绪到达峰值的决策时刻' },
  '#sunk_cost_continue':         { category: '决策催化', desc: '多次 CONTINUE 累积沉没成本' },
  '#one_click_promise':          { category: '决策催化', desc: 'One Click / One Tap 极简承诺' },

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

// ─────────────────────────────────────────────────────────────
//  评分锚点（用于团队成员对齐打分尺度）
// ─────────────────────────────────────────────────────────────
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
