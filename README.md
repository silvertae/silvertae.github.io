# silvertae.dev — 기술블로그

[Astro](https://astro.build)와 [Astro Cactus](https://github.com/chrismwilliams/astro-cactus) 테마(MIT)로 만들고 GitHub Pages로 배포하는 블로그예요.
주소: https://silvertae.github.io

## 로컬에서 실행

패키지 매니저는 pnpm을 써요(`pnpm-lock.yaml`).

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # dist/ 생성 + Pagefind 검색 색인
```

검색(돋보기 아이콘)은 `pnpm build` 뒤 `pnpm preview`에서만 동작해요.

## 글쓰기

| 종류 | 위치 | 주소 |
| --- | --- | --- |
| 글 | `content/posts/이름.md` | `/posts/이름/` |
| 노트(짧은 메모) | `content/notes/이름.md` | `/notes/이름/` |
| 태그 소개(선택) | `content/tags/태그.md` | `/tags/태그/` |

글 frontmatter:

```md
---
title: '글 제목'            # 60자 이내
description: '한 줄 요약'
publishDate: '2026-12-16'
tags: ['astro', 'blog']
# updatedDate: '2026-12-20'
# draft: true               # 배포에서 제외
# pinned: true              # 홈 상단에 고정
# coverImage: { src: './cover.png', alt: '설명' }
---
```

노트 frontmatter(`publishDate`는 시간대까지 적어요):

```md
---
title: '노트 제목'
publishDate: '2026-12-16T21:00:00+09:00'
---
```

main 브랜치에 푸시하면 GitHub Actions가 1분쯤 뒤에 배포해요. 글마다 OG 이미지가 자동으로 만들어져요.

## 설정 위치

| 무엇 | 파일 |
| --- | --- |
| 사이트 주소, 이름, 작성자, 설명, 메뉴, 날짜 형식 | `src/site.config.ts` |
| GitHub 등 소셜 링크 | `src/components/SocialList.astro` |
| 검색엔진 소유 확인 메타 태그 | `src/components/BaseHead.astro` |
| 색상, 폰트(`--font-sans`, `--font-mono`) | `src/styles/global.css` |
| 예전 주소(/blog/...) 리다이렉트 | `astro.config.ts`의 `redirects` |
| 자동 배포 | `.github/workflows/deploy.yml` |

`robots.txt`와 `sitemap-index.xml`은 빌드할 때 자동으로 만들어져요.

## 폰트

- 본문: [Pretendard](https://github.com/orioncactus/pretendard)(OFL). npm 패키지 `pretendard`의 가변 폰트 동적 서브셋을 써서, 페이지에 쓰인 글자 범위만 내려받아요.
- 코드: [D2Coding](https://github.com/naver/d2codingfont)(OFL)의 웹용 서브셋을 `public/fonts/blog-code/`에 넣었어요. 영문·기호 파일(36KB)은 항상 쓰고, 한글 파일(490KB)은 코드에 한글이 있을 때만 내려받아요. 라이선스에 따라 수정본 이름은 "Blog Code"예요.

## 개인 도메인(선택)

1. 도메인 업체 DNS에 GitHub Pages용 레코드를 추가해요(apex 도메인은 A 레코드, `www`는 `silvertae.github.io`를 가리키는 CNAME).
2. `public/CNAME` 파일을 만들고 도메인 한 줄을 적어요.
3. `src/site.config.ts`의 `url`을 새 도메인으로 바꿔요.
