import type { InquiryProjectType, ServiceId } from "@/data/portfolio";

export const HIRE_SERVICE_EVENT = "trisha:select-hire-service";

export function discussProjectForService(
  inquiryType: InquiryProjectType,
  serviceId?: ServiceId
): void {
  if (typeof window === "undefined") return;

  const url = new URL(window.location.href);
  if (serviceId) {
    url.searchParams.set("service", serviceId);
  }
  url.hash = "hire";
  window.history.replaceState({}, "", url.toString());

  window.dispatchEvent(
    new CustomEvent<InquiryProjectType>(HIRE_SERVICE_EVENT, {
      detail: inquiryType,
    })
  );

  const section = document.getElementById("hire");
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  window.setTimeout(() => {
    const nameInput = document.getElementById("inquiry-name") as HTMLInputElement | null;
    nameInput?.focus({ preventScroll: true });
  }, 450);
}
