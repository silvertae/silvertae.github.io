import { html } from "satori-html";
import { siteConfig } from "@/site.config";

// OG image markup, use https://og-playground.vercel.app/ to design your own.
export const ogMarkup = (title: string, pubDate: string, bearSrc: string) =>
	html`<div tw="flex flex-col justify-between w-full h-full p-16 bg-[#1f1712] text-[#d8cdc0]">
		<div tw="flex items-center">
			<img src="${bearSrc}" style="width: 88px; height: 88px" />
			<p tw="ml-6 text-4xl font-bold text-[#fdf6ea]">${siteConfig.title}</p>
		</div>
		<div tw="flex flex-col">
			<h1
				style="word-break: keep-all; font-size: ${title.length > 32 ? 64 : 80}px; line-height: 1.25"
				tw="m-0 font-bold text-[#fdf6ea]"
			>
				${title}
			</h1>
			<p tw="mt-8 mb-0 text-3xl">${pubDate}</p>
		</div>
	</div>`;
