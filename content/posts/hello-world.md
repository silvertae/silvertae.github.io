---
title: '기술블로그를 시작합니다'
description: 'GitHub Pages와 Astro로 블로그를 연 과정을 정리했어요.'
publishDate: '2026-12-15'
tags: ['astro', 'blog']
---

GitHub Pages와 Astro로 기술블로그를 열었어요. 이 글은 첫 글이자, 새 글을 쓰는 방법의 예시예요.

## 새 글 쓰는 법

`content/posts`에 `.md` 파일을 만들고 맨 위에 frontmatter를 적어요.

```md
---
title: '글 제목'
description: '검색 결과와 목록에 보일 한 줄 요약'
publishDate: '2026-12-16'
tags: ['태그1', '태그2']
---

본문은 마크다운으로 써요.
```

파일 이름이 주소가 돼요. `my-post.md`는 `/posts/my-post/`로 열려요. main 브랜치에 푸시하면 GitHub Actions가 1~2분 안에 배포해요.

## 코드 블록

```ts
function greet(name: string): string {
  return `안녕하세요, ${name}님!`;
}
```
