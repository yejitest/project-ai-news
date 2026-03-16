# AI Trend NEWS — Design System Style Guide

> **기준 프레임워크** Tailwind CSS · **레퍼런스 디자인** scoutco.ai · **버전** v1.0.0

---

## 01. 색상 팔레트 (Color Palette)

배경은 거의 순수 검정, 포인트는 네온 그린 단일 컬러. 정보 구분에만 블루를 사용한다.

### Primary — Brand Green

| Token | Hex | 용도 |
|---|---|---|
| `brand-green` | `#00FF88` | Accent · CTA · Live 인디케이터 |
| `brand-green-dim` | `#00C16E` | Hover state |
| `brand-green-muted` | `rgba(0,255,136,0.12)` | Background tint |
| `brand-green-subtle` | `rgba(0,255,136,0.06)` | Card hover background |

### Secondary — Brand Blue & Design Orange

| Token | Hex | 용도 |
|---|---|---|
| `brand-blue` | `#0088FF` | Info · Tech 소스 배지 |
| `brand-blue-dim` | `#0055CC` | Hover state |
| `brand-blue-muted` | `rgba(0,136,255,0.12)` | Background tint |
| `design-orange` | `#FF6B35` | 디자인 카테고리 배지 |

### Neutral — Ink Scale

| Token | Hex | 용도 |
|---|---|---|
| `ink-950` | `#0A0A0A` | Page background |
| `ink-900` | `#111111` | Card background |
| `ink-800` | `#1A1A1A` | Elevated background |
| `ink-700` | `#242424` | — |
| `ink-600` | `#2E2E2E` | Border strong |
| `ink-500` | `#444444` | Disabled text · Placeholder |
| `ink-400` | `#666666` | — |
| `ink-300` | `#888888` | Muted text · 보조 설명 |
| `ink-200` | `#AAAAAA` | Secondary text |
| `ink-100` | `#CCCCCC` | Body text |
| `ink-50` | `#F0F0F0` | Primary text |

### Semantic

| Token | Hex | 용도 |
|---|---|---|
| `success` | `#00FF88` | 성공 상태 |
| `error` | `#FF4444` | 에러 상태 |
| `warning` | `#FFAA00` | 경고 상태 · Ars Technica 배지 |
| `info` | `#0088FF` | 정보 · The Verge 배지 |

### 소스별 배지 컬러

| 소스 | 컬러 |
|---|---|
| The Verge | `#0088FF` |
| Design Compass | `#FF6B35` |
| Wired | `#888888` |
| UX Collective | `#00FF88` |
| Ars Technica | `#FFAA00` |
| Nielsen Norman Group | `#888888` |

---

## 02. 타이포그래피 스케일 (Typography Scale)

두 개의 폰트 패밀리만 사용한다. 레이블·UI 텍스트는 **Space Mono**, 본문·제목은 **Noto Sans KR**.

```js
fontFamily: {
  mono: ['"Space Mono"', 'monospace'],
  sans: ['"Noto Sans KR"', 'sans-serif'],
}
```

### Display — Noto Sans KR Bold

| Token | Size | Line Height | Tracking | 용도 |
|---|---|---|---|---|
| `display-2xl` | 56px | 1.05 | -0.03em | 페이지 메인 타이틀 |
| `display-xl` | 44px | 1.08 | -0.025em | 히어로 헤드라인 |
| `display-lg` | 36px | 1.10 | -0.02em | 섹션 타이틀 |
| `display-md` | 28px | 1.20 | -0.015em | 피처드 카드 제목 |

### Heading — Noto Sans KR

| Token | Size | Weight | 용도 |
|---|---|---|---|
| `heading-lg` | 22px | 700 | 아티클 제목 수준 |
| `heading-md` | 18px | 700 | 섹션 소제목 |
| `heading-sm` | 15px | 500 | 카드 내부 소제목 · 사이드바 |

### Body — Noto Sans KR 400

| Token | Size | Line Height | 용도 |
|---|---|---|---|
| `body-lg` | 16px | 1.75 | 아티클 본문 |
| `body-md` | 14px | 1.75 | 카드 요약문 · 보조 설명 |
| `body-sm` | 13px | 1.65 | 메타 정보 · 캡션 · 푸터 |

### Label / UI — Space Mono Uppercase

| Token | Size | Tracking | Weight | 용도 |
|---|---|---|---|---|
| `label-lg` | 12px | 0.15em | 700 | 섹션 레이블 · 카테고리 |
| `label-md` | 11px | 0.12em | 700 | 버튼 텍스트 · 날짜 |
| `label-sm` | 10px | 0.20em | 400 | 배지 · 태그 · 캡션 |

### Monospace — Space Mono 400

| Token | Size | Tracking | 용도 |
|---|---|---|---|
| `mono-lg` | 14px | 0.02em | 날짜 · 뉴스와이어 메타 |
| `mono-md` | 12px | 0.02em | 버전 · 상태 배지 |
| `mono-sm` | 11px | 0.02em | 푸터 · 저작권 |

---

## 03. 간격 시스템 (Spacing)

4px 베이스 그리드. **컴포넌트 내부 → 컴포넌트 간격 → 섹션 간격** 순으로 증가한다.

| Token | Value | 용도 |
|---|---|---|
| `space-1` | 4px | 아이콘 내부 간격 |
| `space-2` | 8px | 배지 내부 패딩 · 인라인 갭 |
| `space-3` | 12px | 버튼 내부 y패딩 · 카드 메타 간격 |
| `space-4` | 16px | 탭 x패딩 · 인풋 x패딩 |
| `space-6` | 24px | 카드 내부 패딩 (기본) |
| `space-8` | 32px | 피처드 카드 패딩 · 섹션 내부 상단 여백 |
| `space-12` | 48px | 페이지 히어로 상하 패딩 |
| `space-16` | 64px | 섹션 간격 · 페이지 좌우 여백 |
| `space-20` | 80px | 대형 섹션 간격 |
| `space-24` | 96px | 페이지 최상단 히어로 영역 |

### Layout Grid Rules

| 항목 | 데스크탑 (≥1280px) | 모바일 (≤768px) |
|---|---|---|
| Max-width | 1280px | 100% |
| Sidebar | 320px 고정 | 하단 숨김 |
| Feed | flex-1 | Single column |
| Padding x | 32px | 16px |
| Card padding | 24px | 16px |
| Nav height | 60px | 56px |

---

## 04. 컴포넌트 규칙 (Components)

### Button

모든 버튼 공통 규칙:
- **Font** Space Mono 700 11px uppercase tracking-[0.12em]
- **Radius** 3px (`rounded-sm`)
- **Motion** `transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]`
- **Active** `scale-[0.97]` on `:active`

#### 버튼 Variant

| Variant | Background | Border | Text | Hover |
|---|---|---|---|---|
| **Primary** | `#00FF88` | `#00FF88` | `#0A0A0A` | bg → `#00C16E` |
| **Secondary** | transparent | `rgba(0,255,136,0.35)` | `#00FF88` | border → `#00FF88` · bg `rgba(0,255,136,0.06)` |
| **Ghost** | transparent | `rgba(255,255,255,0.10)` | `#888888` | text → `#F0F0F0` · border → `rgba(255,255,255,0.25)` |
| **Danger** | transparent | `rgba(255,68,68,0.35)` | `#FF4444` | border → `#FF4444` · bg `rgba(255,68,68,0.06)` |

#### 버튼 Size

| Size | Padding | Font Size |
|---|---|---|
| **sm** | `6px 14px` | 10px |
| **default** | `10px 20px` | 11px |
| **lg** | `14px 28px` | 12px |

#### Disabled 상태

```css
opacity: 0.4;
cursor: not-allowed;
pointer-events: none;
```

---

### Card

#### News Card (Standard)

```
bg:           ink-900 (#111111)
border:       1px solid rgba(255,255,255,0.06)
border-left:  3px solid brand-green — scaleY(0 → 1) on hover
padding:      24px (p-6)
radius:       4px (rounded)
hover-bg:     rgba(255,255,255,0.025)
hover-border: rgba(255,255,255,0.12)
motion:       bg + border 200ms ease | left-bar scaleY 200ms out-expo
title-hover:  color → brand-green 200ms
```

#### Featured Card

```
bg:           rgba(0,255,136,0.03)
border:       1px solid rgba(0,255,136,0.18)
padding:      32px (p-8)
radius:       4px
hover-bg:     rgba(0,255,136,0.06)
hover-shadow: 0 0 32px rgba(0,255,136,0.08)
```

#### Card Anatomy (구성 순서)

1. **Source badge + date** — Space Mono 10px uppercase
2. **Title** — Noto Sans KR 700 16–19px
3. **Summary** — Noto Sans KR 400 13px `#888888`
4. **Category tag + Read more** — Space Mono 10px, green arrow

---

### Input Field

```
bg:            ink-900 (#111111)
border:        1px solid rgba(255,255,255,0.10)
padding:       10px 14px
radius:        3px
font:          Space Mono 400 12px
placeholder:   ink-500 (#444444)
hover-border:  rgba(255,255,255,0.18)
focus-border:  brand-green (#00FF88)
error-border:  status-error (#FF4444)
disabled:      opacity 0.4 + cursor not-allowed
motion:        border-color 200ms ease
```

#### Input States

| State | Border Color | 비고 |
|---|---|---|
| Default | `rgba(255,255,255,0.10)` | — |
| Hover | `rgba(255,255,255,0.18)` | — |
| Focus | `#00FF88` | outline none |
| Error | `#FF4444` | 에러 메시지 `#FF4444` 12px |
| Disabled | `rgba(255,255,255,0.06)` | opacity 0.4 |

---

### Filter Tab

```
font:            Space Mono 700 11px uppercase tracking-[0.10em]
padding:         6px 16px
radius:          3px
default-border:  1px solid rgba(255,255,255,0.12)
default-color:   ink-300 (#888888)
hover-border:    rgba(0,255,136,0.40)
hover-color:     brand-green (#00FF88)
active-bg:       brand-green (#00FF88)
active-color:    ink-950 (#0A0A0A)
active-weight:   700
motion:          all 200ms ease
```

---

### Source Badge

```
font:    Space Mono 400 10px uppercase tracking-[0.15em]
padding: 3px 8px
radius:  2px (rounded-sm)
style:   1px border + matching text color (no fill, 기본)
```

| 소스 | Border & Text Color |
|---|---|
| The Verge | `#0088FF` |
| Design Compass | `#FF6B35` |
| Wired | `#888888` |
| UX Collective | `#00FF88` |
| Ars Technica | `#FFAA00` |
| NNG | `#888888` |
| `NEW` 특수 배지 | bg `#00FF88` · text `#0A0A0A` · weight 700 |

---

### Navigation Bar

```
position:   sticky top-0 z-[100]
bg:         rgba(10,10,10,0.92) + backdrop-blur-xl (20px)
border-b:   1px solid rgba(255,255,255,0.06)
height:     60px (desktop) | 56px (mobile)
padding-x:  32px (desktop) | 16px (mobile)
logo-font:  Space Mono 700 14px tracking-[0.10em] + live dot animation
```

---

## 05. 모션 & 인터랙션 (Motion & Interaction)

모든 모션은 목적이 있어야 한다. 장식적 애니메이션은 최소화한다.

### Easing Functions

| Token | Value | 용도 |
|---|---|---|
| `out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | 카드 슬라이드 · 패널 열림 · 메뉴 전환 |
| `out-quart` | `cubic-bezier(0.25, 1, 0.5, 1)` | 버튼 호버 · 컬러 전환 |
| `in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | 페이드 · 색상 전환 |

### Duration Tokens

| Token | Value | 용도 |
|---|---|---|
| `fast` | 120ms | 색상 전환 · 불투명도 |
| `normal` | 200ms | 버튼 · 탭 · 테두리 — 대부분의 UI 인터랙션 |
| `slow` | 350ms | 카드 진입 · 사이드 패널 |
| `slower` | 500ms | 페이지 전환 · 히어로 등장 |

### Named Animations

```css
/* pulse-dot — 라이브 인디케이터 점 */
@keyframes pulse-dot {
  0%, 100% { opacity: 1;    transform: scale(1);    }
  50%       { opacity: 0.35; transform: scale(0.75); }
}
animation: pulse-dot 2s ease-in-out infinite;

/* slide-up — 카드 피드 진입 */
@keyframes slide-up {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0);    }
}
animation: slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;

/* fade-in — 페이지 전환 · 아티클 뷰 */
@keyframes fade-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}
animation: fade-in 0.3s ease both;

/* scan-line — 로딩 스켈레톤 shimmer */
@keyframes scan-line {
  from { transform: translateX(-100%); }
  to   { transform: translateX(100%);  }
}
animation: scan-line 2s linear infinite;
```

### Hover 인터랙션 규칙

| 대상 | 동작 |
|---|---|
| `card-left-bar` | `scaleY(0 → 1)` · 200ms out-expo · transform-origin bottom |
| `sidebar-item` | `padding-left(0 → 8px)` · 200ms out-expo |
| `read-more arrow` | `opacity(0 → 1)` · 200ms ease |
| `button` | `scale(0.97)` on `:active` · 100ms |
| `card-title` | `color → brand-green` · 200ms ease |

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 06. tailwind.config.js

프로젝트에 바로 붙여넣을 수 있는 완성 설정 파일.

```js
// tailwind.config.js — AI Trend NEWS
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary
        'brand-green':        '#00FF88',
        'brand-green-dim':    '#00C16E',
        'brand-green-muted':  'rgba(0,255,136,0.12)',
        'brand-green-subtle': 'rgba(0,255,136,0.06)',
        // Secondary
        'brand-blue':         '#0088FF',
        'brand-blue-dim':     '#0055CC',
        'brand-blue-muted':   'rgba(0,136,255,0.12)',
        'design-orange':      '#FF6B35',
        // Neutral
        'ink': {
          950: '#0A0A0A',
          900: '#111111',
          800: '#1A1A1A',
          700: '#242424',
          600: '#2E2E2E',
          500: '#444444',
          400: '#666666',
          300: '#888888',
          200: '#AAAAAA',
          100: '#CCCCCC',
          50:  '#F0F0F0',
        },
        // Semantic
        'success': '#00FF88',
        'error':   '#FF4444',
        'warning': '#FFAA00',
        'info':    '#0088FF',
      },

      fontFamily: {
        mono: ['"Space Mono"', 'monospace'],
        sans: ['"Noto Sans KR"', 'sans-serif'],
      },

      fontSize: {
        'display-2xl': ['56px', { lineHeight: '1.05', letterSpacing: '-0.03em',  fontWeight: '700' }],
        'display-xl':  ['44px', { lineHeight: '1.08', letterSpacing: '-0.025em', fontWeight: '700' }],
        'display-lg':  ['36px', { lineHeight: '1.10', letterSpacing: '-0.02em',  fontWeight: '700' }],
        'display-md':  ['28px', { lineHeight: '1.20', letterSpacing: '-0.015em', fontWeight: '700' }],
        'heading-lg':  ['22px', { lineHeight: '1.35', letterSpacing: '-0.01em',  fontWeight: '700' }],
        'heading-md':  ['18px', { lineHeight: '1.40', letterSpacing: '-0.005em', fontWeight: '700' }],
        'heading-sm':  ['15px', { lineHeight: '1.45', fontWeight: '500' }],
        'body-lg':     ['16px', { lineHeight: '1.75' }],
        'body-md':     ['14px', { lineHeight: '1.75' }],
        'body-sm':     ['13px', { lineHeight: '1.65' }],
        'label-lg':    ['12px', { lineHeight: '1', letterSpacing: '0.15em', fontWeight: '700' }],
        'label-md':    ['11px', { lineHeight: '1', letterSpacing: '0.12em', fontWeight: '700' }],
        'label-sm':    ['10px', { lineHeight: '1', letterSpacing: '0.20em' }],
        'mono-lg':     ['14px', { lineHeight: '1.6', letterSpacing: '0.02em' }],
        'mono-md':     ['12px', { lineHeight: '1.6', letterSpacing: '0.02em' }],
        'mono-sm':     ['11px', { lineHeight: '1.5', letterSpacing: '0.02em' }],
      },

      borderRadius: {
        'sm':      '2px',
        DEFAULT:   '4px',
        'md':      '6px',
        'lg':      '8px',
        'xl':      '12px',
        '2xl':     '16px',
      },

      boxShadow: {
        'glow-green': '0 0 24px rgba(0,255,136,0.18)',
        'glow-blue':  '0 0 24px rgba(0,136,255,0.18)',
        'card':       '0 1px 0 rgba(255,255,255,0.04)',
        'card-hover': '0 0 0 1px rgba(0,255,136,0.25)',
      },

      transitionTimingFunction: {
        'out-expo':  'cubic-bezier(0.16, 1, 0.3, 1)',
        'out-quart': 'cubic-bezier(0.25, 1, 0.5, 1)',
      },

      transitionDuration: {
        'fast':   '120ms',
        'normal': '200ms',
        'slow':   '350ms',
        'slower': '500ms',
      },

      keyframes: {
        'pulse-dot': {
          '0%,100%': { opacity: '1',    transform: 'scale(1)'    },
          '50%':      { opacity: '.35',  transform: 'scale(.75)'  },
        },
        'slide-up': {
          '0%':   { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)'    },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scan-line': {
          '0%':   { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)'  },
        },
      },

      animation: {
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
        'slide-up':  'slide-up 0.4s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in':   'fade-in 0.3s ease both',
        'scan-line': 'scan-line 2s linear infinite',
      },
    },
  },
  plugins: [],
}
```

---

> 이 문서는 AI Trend NEWS v1.0 디자인 시스템 기준 문서입니다.
> 컴포넌트 추가 또는 토큰 변경 시 이 파일과 `tailwind.config.js`를 함께 업데이트해 주세요.
