// 注: process.env.XX是Vercel的环境变量，配置方式见：https://docs.tangly1024.com/article/how-to-config-notion-next#c4768010ae7d44609b744e79e2f9959a

const BLOG = {
  API_BASE_URL: process.env.API_BASE_URL || 'https://app.notion.com/api/v3',
  NOTION_PAGE_ID:
    process.env.NOTION_PAGE_ID ||
    'a9207c9be3f2821b82a50171b0439ba9',
  THEME: process.env.NEXT_PUBLIC_THEME || 'starter',
  LANG: process.env.NEXT_PUBLIC_LANG || 'en-US',
  SINCE: process.env.NEXT_PUBLIC_SINCE || 2025,

  PSEUDO_STATIC: process.env.NEXT_PUBLIC_PSEUDO_STATIC || false,
  NEXT_REVALIDATE_SECOND: process.env.NEXT_PUBLIC_REVALIDATE_SECOND || 60,
  REVALIDATION_TOKEN: process.env.REVALIDATION_TOKEN || '',
  APPEARANCE: process.env.NEXT_PUBLIC_APPEARANCE || 'light',
  APPEARANCE_DARK_TIME: false,

  AUTHOR: process.env.NEXT_PUBLIC_AUTHOR || 'OmniVision',
  BIO: process.env.NEXT_PUBLIC_BIO || 'Ready-to-run AI vision software for Windows.',
  LINK: process.env.NEXT_PUBLIC_LINK || 'https://omnivision.pages.dev',
  KEYWORDS: process.env.NEXT_PUBLIC_KEYWORD || 'OmniVision, YOLOv8, YOLOv11, AI detection, computer vision, Windows',
  BLOG_FAVICON: process.env.NEXT_PUBLIC_FAVICON || '/favicon.ico',
  PWA_ENABLE: process.env.NEXT_PUBLIC_PWA_ENABLE || false,
  PWA_NAME: process.env.NEXT_PUBLIC_PWA_NAME || '',
  PWA_SHORT_NAME: process.env.NEXT_PUBLIC_PWA_SHORT_NAME || '',
  PWA_ICON: process.env.NEXT_PUBLIC_PWA_ICON || '',
  PWA_ICON_192: process.env.NEXT_PUBLIC_PWA_ICON_192 || '',
  PWA_ICON_512: process.env.NEXT_PUBLIC_PWA_ICON_512 || '',
  PWA_ICON_192_MASKABLE: process.env.NEXT_PUBLIC_PWA_ICON_192_MASKABLE || '',
  PWA_ICON_512_MASKABLE: process.env.NEXT_PUBLIC_PWA_ICON_512_MASKABLE || '',
  PWA_THEME_COLOR: process.env.NEXT_PUBLIC_PWA_THEME_COLOR || '',
  PWA_BACKGROUND_COLOR: process.env.NEXT_PUBLIC_PWA_BACKGROUND_COLOR || '',
  BEI_AN: process.env.NEXT_PUBLIC_BEI_AN || '',
  BEI_AN_LINK: process.env.NEXT_PUBLIC_BEI_AN_LINK || 'https://beian.miit.gov.cn/',
  BEI_AN_GONGAN: process.env.NEXT_PUBLIC_BEI_AN_GONGAN || '',

  // RSS订阅
  ENABLE_RSS: process.env.NEXT_PUBLIC_ENABLE_RSS || false,
  RSS_FULL_CONTENT: process.env.RSS_FULL_CONTENT || true,

  // 其它复杂配置
  ...require('./conf/comment.config'),
  ...require('./conf/contact.config'),
  ...require('./conf/post.config'),
  ...require('./conf/analytics.config'),
  ...require('./conf/image.config'),
  ...require('./conf/font.config'),
  ...require('./conf/right-click-menu'),
  ...require('./conf/code.config'),
  ...require('./conf/animation.config'),
  ...require('./conf/widget.config'),
  ...require('./conf/ad.config'),
  ...require('./conf/plugin.config'),
  ...require('./conf/ai.config'),
  ...require('./conf/performance.config'),
  ...require('./conf/top-tag.config'),

  // 高级用法
  ...require('./conf/layout-map.config'),
  ...require('./conf/notion.config'),
  ...require('./conf/dev.config'),

  // 自定义外部脚本，外部样式
  CUSTOM_EXTERNAL_JS: [''],
  CUSTOM_EXTERNAL_CSS: [''],

  // 自定义菜单
  CUSTOM_MENU: [
    { name: 'Home', url: '/', href: '/' },
    { name: 'Pricing', url: '/#pricing', href: '/#pricing' },
    { name: 'Support', url: 'mailto:lyra0817@qq.com', href: 'mailto:lyra0817@qq.com' }
  ],

  // 文章列表相关设置
  CAN_COPY: process.env.NEXT_PUBLIC_CAN_COPY || true,

  ...require('./conf/techgrow.config'),

  LAYOUT_SIDEBAR_REVERSE:
    process.env.NEXT_PUBLIC_LAYOUT_SIDEBAR_REVERSE || false,

  GREETING_WORDS:
    process.env.NEXT_PUBLIC_GREETING_WORDS ||
    'Welcome to OmniVision',

  GREETING_WORDS_TYPE_SPEED:
    process.env.NEXT_PUBLIC_GREETING_WORDS_TYPE_SPEED || 200,

  GREETING_WORDS_BACK_SPEED:
    process.env.NEXT_PUBLIC_GREETING_WORDS_BACK_SPEED || 100,

  UUID_REDIRECT: process.env.UUID_REDIRECT || false,

  INNER_PAGE_URL_PARENT_PATH:
    process.env.NEXT_PUBLIC_INNER_PAGE_URL_PARENT_PATH || false
}

module.exports = BLOG
