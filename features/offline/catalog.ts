export type CatalogItem = { href: string; label: string };
const groups: Record<string, RegExp> = {
  "Business & Corporate":
    /business|company|corporat|partnership|llc|incorporation|commercial/,
  Employment: /employ|work|w-4|w4|p45|p60|recommen/,
  "Government Services": /government|pension|benefit|application|claim|agency/,
  "Immigration & Travel":
    /immigra|visa|passport|travel|i-?9|i-?485|i-?751|i-?539/,
  "Legal & Personal":
    /agreement|deed|legal|affidavit|personal|will|lease|notice/,
  "Tax Forms": /tax|1099|1040|w-?[249]|withholding/,
  "Bills of Sale": /bill.of.sale/,
  "Rental & Tenancy": /lease|rent|tenancy/,
  "Eviction Notices": /evict|notice.to.quit/,
  "Transfer on Death Deeds": /deed|beneficiary/,
  "Power of Attorney": /power.of.attorney/,
  "Non-Disclosure Agreements": /non.disclosure|nda/,
  "Recommendation Letters": /recommendation/,
  "Medical & Verification Letters":
    /medical|verification|pregnancy|emotional.support/,
  "Debt & Disputes": /debt|payment|dispute|sue/,
};
export function setupCatalog(root: HTMLElement, items: CatalogItem[]) {
  const input = root.querySelector<HTMLInputElement>("input[type=search]");
  const link = root.querySelector<HTMLAnchorElement>('a[href^="/forms/"]');
  const grid = link?.parentElement;
  if (!grid || !link || !input) return;
  const popular = Array.from(grid.children);
  let category = "Most Popular";
  function update() {
    const query = input!.value.trim().toLowerCase();
    if (!query && category === "Most Popular") {
      grid!.replaceChildren(...popular);
      return;
    }
    const matches = items.filter((item) => {
      const value = (item.label + " " + item.href).toLowerCase();
      return query
        ? value.includes(query)
        : !groups[category] || groups[category].test(value);
    });
    grid!.replaceChildren(
      ...matches.map((item) => {
        const el = document.createElement("a");
        el.className = link!.className;
        el.textContent = item.label;
        el.href = item.href;
        return el;
      }),
    );
    if (!matches.length) grid!.textContent = "No matching forms found.";
  }
  input.oninput = update;
  return (label: string, button: HTMLButtonElement) => {
    if (
      !Object.hasOwn(groups, label) &&
      !["All Forms", "All Templates", "Most Popular", "Show more"].includes(
        label,
      )
    )
      return false;
    category = label;
    input.value = "";
    update();
    root
      .querySelectorAll("[data-category-active]")
      .forEach((e) => e.removeAttribute("data-category-active"));
    button.setAttribute("data-category-active", "true");
    grid.scrollTop = 0;
    return true;
  };
}
