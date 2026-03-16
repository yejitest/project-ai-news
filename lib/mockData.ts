import type { NewsArticle } from './types'

const now = Date.now()
const ago = (minutes: number) => new Date(now - minutes * 60 * 1000).toISOString()

export const MOCK_ARTICLES: NewsArticle[] = [
  {
    id: 'art-001',
    title: 'OpenAI Releases GPT-5 with Unprecedented Multimodal Reasoning',
    titleKo: 'OpenAI, 전례 없는 멀티모달 추론 능력의 GPT-5 정식 출시',
    summary:
      'The latest flagship model achieves superhuman performance on medical, legal, and creative reasoning benchmarks while cutting inference costs by 40 percent.',
    summaryKo:
      '최신 플래그십 모델은 의료, 법률, 창의적 추론 벤치마크에서 초인적 성능을 달성하는 동시에 추론 비용을 40% 절감했습니다. 디자이너들의 AI 워크플로우에도 직접적인 영향을 미칠 것으로 전망됩니다.',
    source: 'the-verge',
    url: 'https://theverge.com',
    publishedAt: ago(15),
    category: 'ai-update',
    imageUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=720&q=80&auto=format&fit=crop',
    isNew: true,
    isFeatured: true,
  },
  {
    id: 'art-002',
    title: 'Figma Launches AI Design Assistant "Figma Brain" in Public Beta',
    titleKo: 'Figma, AI 디자인 어시스턴트 "Figma Brain" 퍼블릭 베타 출시',
    summary:
      'The new AI layer generates UI components from natural language prompts, suggests design tokens, and automates responsive layout adjustments within the editor.',
    summaryKo:
      '새 AI 레이어는 자연어 프롬프트로 UI 컴포넌트를 생성하고, 디자인 토큰을 제안하며, 에디터 내에서 반응형 레이아웃 조정을 자동화합니다.',
    source: 'design-compass',
    url: 'https://designcompass.org',
    publishedAt: ago(90),
    category: 'tools-product',
    imageUrl: 'https://images.unsplash.com/photo-1618172193763-c511deb635ca?w=720&q=80&auto=format&fit=crop',
    isNew: true,
    isFeatured: true,
  },
  {
    id: 'art-003',
    title: 'Google Gemini 2.0: What the New Model Means for Creative Professionals',
    titleKo: '구글 Gemini 2.0: 크리에이티브 전문가에게 새 모델이 의미하는 것',
    summary:
      'Gemini 2.0 introduces a 2-million token context window and native image editing that designers can integrate directly into Google Workspace tools.',
    summaryKo:
      'Gemini 2.0은 200만 토큰 컨텍스트 창과 Google Workspace 도구에 직접 통합할 수 있는 네이티브 이미지 편집 기능을 도입했습니다.',
    source: 'ars-technica',
    url: 'https://arstechnica.com',
    publishedAt: ago(180),
    category: 'ai-update',
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=720&q=80&auto=format&fit=crop',
  },
  {
    id: 'art-004',
    title: "How AI Is Reshaping the UX Designer's Daily Workflow in 2026",
    titleKo: '2026년 AI가 UX 디자이너의 일상 업무 방식을 어떻게 재편하고 있는가',
    summary:
      'A comprehensive survey of 1,200 UX practitioners reveals that 78% now use AI tools daily, with most reporting significant gains in prototyping speed.',
    summaryKo:
      '1,200명의 UX 전문가 조사 결과 78%가 AI 툴을 매일 사용하며, 대부분이 프로토타이핑 속도에서 상당한 향상을 보고했습니다.',
    source: 'ux-collective',
    url: 'https://uxdesign.cc',
    publishedAt: ago(240),
    category: 'design-ai',
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=720&q=80&auto=format&fit=crop',
  },
  {
    id: 'art-005',
    title: "Anthropic's Claude 3.7 Sonnet Sets New Standard for Visual Design Tasks",
    titleKo: 'Anthropic Claude 3.7 Sonnet, 시각 디자인 작업의 새 기준 수립',
    summary:
      "The model's extended thinking mode solves complex multi-step design problems and generates production-ready code directly from wireframe screenshots.",
    summaryKo:
      '확장 사고 모드를 통해 복잡한 다단계 디자인 문제를 해결하고 와이어프레임 스크린샷에서 바로 프로덕션 준비 코드를 생성할 수 있습니다.',
    source: 'wired',
    url: 'https://wired.com',
    publishedAt: ago(360),
    category: 'ai-update',
    imageUrl: 'https://images.unsplash.com/photo-1676299081847-afe31d78fdd9?w=720&q=80&auto=format&fit=crop',
  },
  {
    id: 'art-006',
    title: 'NN/g Research: 7 UX Patterns for AI-Powered Interfaces That Actually Work',
    titleKo: 'NN/g 연구: 실제로 작동하는 AI 기반 인터페이스를 위한 7가지 UX 패턴',
    summary:
      "Nielsen Norman Group's new research identifies key interaction patterns that reduce user confusion and build trust in AI-driven product experiences.",
    summaryKo:
      'Nielsen Norman Group의 새 연구는 사용자 혼란을 줄이고 AI 기반 제품 경험에 대한 신뢰를 구축하는 핵심 인터랙션 패턴을 파악했습니다.',
    source: 'nng',
    url: 'https://nngroup.com',
    publishedAt: ago(420),
    category: 'design-ai',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=720&q=80&auto=format&fit=crop',
  },
  {
    id: 'art-007',
    title: 'Stable Diffusion 4.0 Arrives With Native Typography and Brand Awareness',
    titleKo: 'Stable Diffusion 4.0, 네이티브 타이포그래피 및 브랜드 인식 기능으로 출시',
    summary:
      'The new release solves longstanding issues with text rendering in AI images and can be fine-tuned on brand guidelines within minutes.',
    summaryKo:
      '새 릴리스는 AI 이미지의 텍스트 렌더링 문제를 해결하고 브랜드 가이드라인에 맞춰 몇 분 안에 파인튜닝할 수 있습니다.',
    source: 'the-verge',
    url: 'https://theverge.com',
    publishedAt: ago(480),
    category: 'tools-product',
    imageUrl: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=720&q=80&auto=format&fit=crop',
  },
  {
    id: 'art-008',
    title: 'AI 도구가 디자인 산업 생태계를 바꾸고 있다 — 2026 상반기 리포트',
    titleKo: 'AI 도구가 디자인 산업 생태계를 바꾸고 있다 — 2026 상반기 리포트',
    summary:
      '국내 디자이너 500명 대상 조사에서 AI 도구 도입률이 전년 대비 3배 증가했으며 주요 활용 영역은 이미지 생성, 카피라이팅, UI 초안 작성 순으로 나타났습니다.',
    summaryKo:
      '국내 디자이너 500명 대상 조사에서 AI 도구 도입률이 전년 대비 3배 증가했으며 주요 활용 영역은 이미지 생성, 카피라이팅, UI 초안 작성 순으로 나타났습니다.',
    source: 'design-compass',
    url: 'https://designcompass.org',
    publishedAt: ago(600),
    category: 'design-ai',
    imageUrl: 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?w=720&q=80&auto=format&fit=crop',
  },
  {
    id: 'art-009',
    title: 'Cursor, Windsurf, and GitHub Copilot: The AI Coding War Is Good for Designers',
    titleKo: 'Cursor, Windsurf, GitHub Copilot: AI 코딩 전쟁이 디자이너에게 좋은 이유',
    summary:
      'The fierce competition among AI coding tools is collapsing the barrier between design handoff and implementation, giving designers unprecedented code-level control.',
    summaryKo:
      'AI 코딩 도구 간의 치열한 경쟁은 디자인 핸드오프와 구현 사이의 장벽을 허물어 디자이너에게 전례 없는 코드 수준의 제어권을 부여하고 있습니다.',
    source: 'ars-technica',
    url: 'https://arstechnica.com',
    publishedAt: ago(720),
    category: 'tools-product',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=720&q=80&auto=format&fit=crop',
  },
  {
    id: 'art-010',
    title: "The Invisible Interface: Designing for AI Systems You Can't See",
    titleKo: '보이지 않는 인터페이스: 볼 수 없는 AI 시스템을 위한 디자인',
    summary:
      'As AI becomes ambient, UX designers must rethink feedback loops, trust signals, and mental models for systems that operate invisibly in the background.',
    summaryKo:
      'AI가 주변화되면서 UX 디자이너는 백그라운드에서 보이지 않게 작동하는 시스템의 피드백 루프, 신뢰 신호, 멘탈 모델을 재고해야 합니다.',
    source: 'ux-collective',
    url: 'https://uxdesign.cc',
    publishedAt: ago(900),
    category: 'design-ai',
    imageUrl: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=720&q=80&auto=format&fit=crop',
  },
  {
    id: 'art-011',
    title: 'EU AI Act Takes Effect: How Designers Must Adapt Their Products Now',
    titleKo: 'EU AI 법 발효: 디자이너가 지금 제품을 어떻게 적응시켜야 하는가',
    summary:
      'The regulation introduces mandatory transparency indicators, algorithmic fairness requirements, and new accessibility standards for all AI-driven interfaces in Europe.',
    summaryKo:
      '이 규정은 유럽 내 모든 AI 기반 인터페이스에 의무적 투명성 지표, 알고리즘 공정성 요구사항, 새로운 접근성 기준을 도입합니다.',
    source: 'wired',
    url: 'https://wired.com',
    publishedAt: ago(1080),
    category: 'ai-update',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=720&q=80&auto=format&fit=crop',
  },
  {
    id: 'art-012',
    title: 'Sora 2.0 Brings Cinematic AI Video Generation to Brand Storytelling',
    titleKo: 'Sora 2.0, 브랜드 스토리텔링에 영화급 AI 비디오 생성 기능 도입',
    summary:
      "OpenAI's upgraded video model supports 4K output, custom style presets, and seamless brand kit integration that marketing and design teams can use immediately.",
    summaryKo:
      'OpenAI의 업그레이드된 비디오 모델은 마케팅·디자인 팀이 즉시 활용 가능한 4K 출력, 사용자 정의 스타일 프리셋, 원활한 브랜드 키트 통합을 지원합니다.',
    source: 'the-verge',
    url: 'https://theverge.com',
    publishedAt: ago(1260),
    category: 'tools-product',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=720&q=80&auto=format&fit=crop',
  },
]

export const MOCK_FEATURED = MOCK_ARTICLES[0]
export const MOCK_FEATURED_ARTICLES = MOCK_ARTICLES.filter((a) => a.isFeatured)
