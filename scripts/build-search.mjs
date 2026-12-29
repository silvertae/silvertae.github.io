// 검색 색인을 만들어요. (npm run build 뒤에 자동 실행)
// Pagefind는 한국어를 띄어쓰기로만 나누고 단어의 앞부분만 맞춰 봐요.
// "기술블로그를"을 "블로그"로도 찾도록, 단어의 뒷부분들을 화면에 안 보이는 검색 정보로 더해요.
import fs from "node:fs";
import path from "node:path";
import * as pagefind from "pagefind";

const site = "dist";
const BODY = /<article[^>]*data-pagefind-body[^>]*>/;

/** "기술블로그를" -> "술블로그를", "블로그를", "로그를", "그를" */
function wordParts(text) {
	const parts = new Set();
	for (const word of text.match(/[가-힣]{3,}/g) ?? []) {
		for (let i = 1; i <= word.length - 2; i++) parts.add(word.slice(i));
	}
	return [...parts].join(" ");
}

function check({ errors }) {
	if (errors.length) throw new Error(errors.join("\n"));
}

const { errors, index } = await pagefind.createIndex();
check({ errors });

let count = 0;
for (const file of fs.globSync("**/*.html", { cwd: site })) {
	const html = fs.readFileSync(path.join(site, file), "utf8");
	const body = html.match(BODY);
	if (!body) continue;
	const start = body.index + body[0].length;
	const text = html.slice(start, html.indexOf("</article>", start)).replace(/<[^>]+>/g, " ");
	const hidden = `<span data-pagefind-meta="parts[data-parts]" data-parts="${wordParts(text)}"></span>`;
	check(
		await index.addHTMLFile({
			content: html.slice(0, start) + hidden + html.slice(start),
			sourcePath: file.split(path.sep).join("/"),
		}),
	);
	count++;
}
if (count === 0) throw new Error("검색에 넣을 글이 없어요. data-pagefind-body를 확인하세요.");

check(await index.writeFiles({ outputPath: path.join(site, "pagefind") }));
await pagefind.close();
console.log(`검색 색인: ${count}쪽`);
