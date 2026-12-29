import type { APIContext, InferGetStaticPropsType } from "astro";
// Roboto Mono에는 한글이 없어 제목이 비어 보였어요. 본문과 같은 Pretendard를 써요.
import PretendardBold from "pretendard/dist/web/static/woff/Pretendard-Bold.woff";
import PretendardRegular from "pretendard/dist/web/static/woff/Pretendard-Regular.woff";
import satori, { type SatoriOptions } from "satori";
import sharp from "sharp";
import bearSvg from "@/assets/bear.svg?raw";
import { getAllPosts } from "@/data/post";
import { getFormattedDate } from "@/utils/date";
import { readCache, writeToCache } from "./_cacheUtil";
import { ogMarkup } from "./_ogMarkup";

const ogOptions: SatoriOptions = {
	// debug: true,
	fonts: [
		{
			data: Buffer.from(PretendardRegular),
			name: "Pretendard",
			style: "normal",
			weight: 400,
		},
		{
			data: Buffer.from(PretendardBold),
			name: "Pretendard",
			style: "normal",
			weight: 700,
		},
	],
	height: 630,
	width: 1200,
};

/** satori가 SVG 그림을 그리지 못해서 PNG로 바꿔 넣어요. */
async function getBear() {
	const png = await sharp(Buffer.from(bearSvg)).resize(176).png().toBuffer();
	return `data:image/png;base64,${png.toString("base64")}`;
}

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export async function GET(context: APIContext) {
	const { pubDate, title } = context.props as Props;

	// check the og-image cache
	let pngBuffer = readCache(title, pubDate);
	if (!pngBuffer) {
		console.info(`Generating new OG image for: ${title}`);
		const postDate = getFormattedDate(pubDate, {
			month: "long",
		});
		const svg = await satori(ogMarkup(title, postDate, await getBear()), ogOptions);
		pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();
		writeToCache(title, pubDate, pngBuffer);
	}

	return new Response(new Uint8Array(pngBuffer), {
		headers: {
			"Cache-Control": "public, max-age=31536000, immutable",
			"Content-Type": "image/png",
		},
	});
}

export async function getStaticPaths() {
	const posts = await getAllPosts();
	return posts
		.values()
		.filter(({ data }) => !data.ogImage)
		.map((post) => ({
			params: { slug: post.id },
			props: {
				pubDate: post.data.updatedDate ?? post.data.publishDate,
				title: post.data.title,
			},
		}))
		.toArray();
}
