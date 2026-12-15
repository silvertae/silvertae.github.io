# silvertae.dev — 기술블로그

Astro 공식 블로그 예제로 만들고 GitHub Pages로 배포하는 블로그예요.

## 로컬에서 실행

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ 에 정적 파일 생성 (sitemap-index.xml 포함)
```

## 글쓰기

`src/content/blog/`에 `.md`(또는 `.mdx`) 파일을 추가하고 main에 푸시하면 자동 배포돼요.

```md
---
title: '글 제목'
description: '한 줄 요약'
pubDate: '2026-12-16'
---
```

## 설정 위치

| 무엇 | 파일 |
| --- | --- |
| 사이트 주소(`site`) | `astro.config.mjs` |
| 블로그 이름, 설명, 작성자, GitHub 링크 | `src/consts.ts` |
| 검색엔진용 사이트맵 위치 | `public/robots.txt` |
| 자동 배포 | `.github/workflows/deploy.yml` |

## 배포 체크리스트

1. GitHub에 `silvertae.github.io` 이름으로 **공개** 저장소를 만들고 이 프로젝트를 푸시해요(`package-lock.json` 포함).
2. 저장소 **Settings > Pages > Source**를 **GitHub Actions**로 바꿔요.
3. Actions 탭에서 배포가 끝나면 https://silvertae.github.io 로 접속해요.
4. 구글 서치 콘솔, 네이버 서치어드바이저에 사이트를 등록하고 소유 확인 후 `https://silvertae.github.io/sitemap-index.xml`을 제출해요.
   - HTML 태그 방식으로 소유 확인할 때는 `src/components/BaseHead.astro`의 `<head>` 메타 태그 아래에 받은 `<meta>`를 붙여 넣으면 돼요.

## 개인 도메인(선택)

1. 도메인 업체 DNS에 GitHub Pages용 레코드를 추가해요(apex 도메인은 A 레코드, `www`는 `silvertae.github.io`를 가리키는 CNAME).
2. `public/CNAME` 파일을 만들고 도메인 한 줄(예: `blog.example.com`)을 적어요.
3. `astro.config.mjs`의 `site`와 `public/robots.txt`의 Sitemap 주소를 새 도메인으로 바꿔요.
