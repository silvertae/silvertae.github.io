import type { Page } from "astro";

type PagePosition = Pick<Page, "currentPage" | "lastPage">;

/** 2쪽부터 브라우저 탭 제목에 쪽수를 붙여요. "글" -> "글 (2/4쪽)" */
export function getPagedTitle(title: string, { currentPage, lastPage }: PagePosition) {
	return currentPage > 1 ? `${title} (${currentPage}/${lastPage}쪽)` : title;
}

/** 처음, 마지막, 지금 쪽과 그 옆 쪽만 골라요. 건너뛴 자리는 null이에요. 최대 7칸이라 폰에서도 한 줄이에요. */
export function getPageNumbers({ currentPage, lastPage }: PagePosition): (number | null)[] {
	if (lastPage <= 7) return Array.from({ length: lastPage }, (_, i) => i + 1);
	if (currentPage <= 4) return [1, 2, 3, 4, 5, null, lastPage];
	if (currentPage >= lastPage - 3) {
		return [1, null, ...Array.from({ length: 5 }, (_, i) => lastPage - 4 + i)];
	}
	return [1, null, currentPage - 1, currentPage, currentPage + 1, null, lastPage];
}
