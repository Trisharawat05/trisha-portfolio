import type { PortfolioFilterId } from "@/data/portfolio";

export const PORTFOLIO_FILTER_EVENT = "trisha:select-portfolio-filter";

export function selectPortfolioFilterAndScroll(filterId: PortfolioFilterId): void {
  if (typeof window === "undefined") return;

  const url = new URL(window.location.href);
  if (filterId === "all") {
    url.searchParams.delete("filter");
  } else {
    url.searchParams.set("filter", filterId);
  }
  url.hash = "projects";
  window.history.replaceState({}, "", url.toString());

  window.dispatchEvent(
    new CustomEvent<PortfolioFilterId>(PORTFOLIO_FILTER_EVENT, {
      detail: filterId,
    })
  );

  const target = document.getElementById("projects");
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
