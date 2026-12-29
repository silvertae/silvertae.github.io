import type { AstroExpressiveCodeOptions } from "astro-expressive-code";
import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
	// ! Please remember to replace the following site property with your own domain, used in astro.config.ts
	url: "https://silvertae.github.io/",
	/*
		- Used to construct the meta title property found in src/components/BaseHead.astro L:11
		- The webmanifest name found in astro.config.ts L:42
		- The link value found in src/components/layout/Header.astro L:35
		- In the footer found in src/components/layout/Footer.astro L:12
	*/
	title: "silvertae.dev",
	// Used as both a meta property (src/components/BaseHead.astro L:31 + L:49) & the generated satori png (src/pages/og-image/[slug].png.ts)
	author: "silvertae",
	// Used as the default description meta property and webmanifest description
	description: "배운 것을 기록하는 기술블로그",
	// HTML lang property, found in src/layouts/Base.astro L:18 & astro.config.ts L:48
	lang: "ko-KR",
	// Meta property, found in src/components/BaseHead.astro L:42
  ogLocale: "ko_KR",
  // Determines whether to show the logo in the templates header
	showLogo: true,
	// Date.prototype.toLocaleDateString() parameters, found in src/utils/date.ts.
	date: {
		options: {
			day: "numeric",
			month: "long",
			// 빌드 서버(UTC)가 아니라 한국 시간으로 날짜를 표시해요.
			timeZone: "Asia/Seoul",
			year: "numeric",
		},
	},
};

// Used to generate links in both the Header & Footer.
export const menuLinks: { path: string; title: string }[] = [
	{
		path: "/",
		title: "홈",
	},
	{
		path: "/about/",
		title: "소개",
	},
	{
		path: "/posts/",
		title: "글",
	},
	{
		path: "/notes/",
		title: "노트",
	},
];

// https://expressive-code.com/reference/configuration/
export const expressiveCodeOptions: AstroExpressiveCodeOptions = {
	styleOverrides: {
		borderRadius: "4px",
		codeFontFamily:
			'"Blog Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
		codeFontSize: "0.875rem",
		codeLineHeight: "1.7142857rem",
		// 폰에서는 안쪽 여백을 줄여 코드가 덜 잘리게 해요.
		codePaddingInline: "clamp(0.75rem, 2.5vw, 1rem)",
		frames: {
			frameBoxShadowCssValue: "none",
		},
		uiLineHeight: "inherit",
	},
	themeCssSelector(theme, { styleVariants }) {
		// If one dark and one light theme are available
		// generate theme CSS selectors compatible with cactus-theme dark mode switch
		if (styleVariants.length >= 2) {
			const baseTheme = styleVariants[0]?.theme;
			const altTheme = styleVariants.find((v) => v.theme.type !== baseTheme?.type)?.theme;
			if (theme === baseTheme || theme === altTheme) return `[data-theme='${theme.type}']`;
		}
		// return default selector
		return `[data-theme="${theme.name}"]`;
	},
	// One dark, one light theme => https://expressive-code.com/guides/themes/#available-themes
	themes: ["dracula", "github-light"],
	// 코드 상자의 흰색·푸른색 바탕을 블로그의 크림·브라운 톤에 맞춰요.
	customizeTheme(theme) {
		if (theme.name === "github-light") {
			theme.bg = "#f8f2ea";
			theme.colors["editor.background"] = "#f8f2ea";
			theme.colors["terminal.background"] = "#f8f2ea";
			theme.colors["editorGroupHeader.tabsBackground"] = "#efe6da";
			theme.colors["editorGroupHeader.tabsBorder"] = "#e2d6c7";
			theme.colors["tab.activeBackground"] = "#f8f2ea";
			theme.colors["titleBar.activeBackground"] = "#efe6da";
			theme.colors["titleBar.border"] = "#e2d6c7";
			return;
		}
		if (theme.name !== "dracula") return;
		theme.bg = "#2a201a";
		theme.colors["editor.background"] = "#2a201a";
		theme.colors["terminal.background"] = "#2a201a";
		theme.colors["editorGroupHeader.tabsBackground"] = "#1a130e";
		theme.colors["tab.activeBackground"] = "#2a201a";
		theme.colors["titleBar.activeBackground"] = "#1a130e";
	},
	useThemedScrollbars: false,
};
