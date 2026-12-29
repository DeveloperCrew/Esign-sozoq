import { setupCatalog, type CatalogItem } from "./catalog";
import { toggleDisclosure, setupReviews } from "./capturedWidgets";
import type { WorkspaceInput } from "./LocalWorkspace";

const textTools = new Set([
  "markdown-to-pdf",
  "ai-detector",
  "ai-humanizer",
  "plagiarism-checker",
  "ai-presentation-maker",
]);
const sample =
  "Every morning the team checks the documents that arrived overnight. Each reviewer confirms the page order and checks that names and dates are correct before sending the file back to its author.";

type PageActions = {
  setWorkspace: (input: WorkspaceInput) => void;
  setMessage: (message: string) => void;
  setHeadings: (headings: HTMLElement[]) => void;
};

// Snapshots have no React handlers. Delegate their controls to the containing main element.
export function bindPage(
  main: HTMLElement,
  tool: string | null,
  catalog: CatalogItem[],
  { setWorkspace, setMessage, setHeadings }: PageActions,
) {
  const category = catalog.length ? setupCatalog(main, catalog) : undefined;
  const clearReviews = setupReviews(main);
  const text = main.querySelector<HTMLTextAreaElement>("textarea");
  const input = main.querySelector<HTMLInputElement>("input[type=file]");
  const search = main.querySelector<HTMLInputElement>(
    'input[placeholder*="Search help"]',
  );
  if (search)
    search.oninput = () => {
      main
        .querySelectorAll<HTMLAnchorElement>('a[href^="/help/"]')
        .forEach((el) => {
          el.hidden = !el.textContent
            ?.toLowerCase()
            .includes(search.value.toLowerCase().trim());
        });
    };
  function start(files: File[] = [], body = "") {
    if (tool) setWorkspace({ route: tool, files, text: body });
    else setMessage("This action requires an online service.");
  }
  async function load(files: File[]) {
    if (!files.length) return;
    if (files.some((f) => f.size > 100 * 1024 * 1024)) {
      setMessage("Choose files up to 100 MB each.");
      return;
    }
    if (
      tool &&
      textTools.has(tool) &&
      /\.(txt|csv|md|markdown)$/i.test(files[0].name)
    ) {
      const body = await files[0].text();
      if (text) {
        text.value = body;
        text.dispatchEvent(new Event("input", { bubbles: true }));
        return;
      }
      start([], body);
      return;
    }
    start(files);
  }
  function change(e: Event) {
    const el = e.target;
    if (el instanceof HTMLInputElement && el.files?.length) {
      void load(Array.from(el.files));
      el.value = "";
    }
  }
  function click(e: MouseEvent) {
    const el = e.target as Element;
    if (el.closest("a,input,textarea,select")) return;
    const btn = el.closest("button");
    if (!btn && el.closest(".file-dropzone")) {
      e.preventDefault();
      input?.click();
      return;
    }
    if (!btn) return;
    const label = (btn.textContent || "").replace(/\s+/g, " ").trim();
    const aria = btn.getAttribute("aria-label") || "";
    e.preventDefault();
    if (btn.dataset.slot === "accordion-trigger") {
      toggleDisclosure(btn);
      return;
    }
    if (/^(Previous|Next) reviews$/.test(aria)) return;
    if (category?.(label, btn)) return;
    if (aria === "Country") {
      setMessage(
        "This offline catalog includes global results. Country-specific lists weren’t included.",
      );
      return;
    }
    if (
      btn.dataset.slot === "file-upload-trigger" ||
      btn.id.includes("upload-trigger") ||
      label.startsWith("Upload") ||
      aria === "Upload"
    ) {
      if (input) input.click();
      else start();
      return;
    }
    if (label === "Jump to section") {
      setHeadings(
        Array.from(main.querySelectorAll<HTMLElement>("h2,h3")).filter((h) =>
          h.textContent?.trim(),
        ),
      );
      return;
    }
    if (label === "Sample text" && text) {
      text.value = sample;
      text.dispatchEvent(new Event("input", { bubbles: true }));
      return;
    }
    if (label === "Paste text" && text) {
      text.focus();
      return;
    }
    if (/Google Drive|Dropbox|Paste link/.test(label)) {
      setMessage(
        "Cloud connections are unavailable offline. Choose a file from this device.",
      );
      return;
    }
    if (label === "Get Started" && input) {
      input.click();
      return;
    }
    if (
      tool &&
      (/Get Form|Fill Template|Humanize|Check for AI|Check for plagiarism|Create.*presentation|Remove plagiarism|Convert|Transcribe|Translate|Recognize|Compress|Merge|Split|Process|Get Started/i.test(
        label,
      ) ||
        aria === "Create presentation")
    ) {
      start([], text?.value || "");
      return;
    }
    if (btn.getAttribute("role") === "tab") {
      btn.parentElement
        ?.querySelectorAll('[role="tab"]')
        .forEach((tab) =>
          tab.setAttribute("aria-selected", String(btn === tab)),
        );
      return;
    }
    if (tool && text && label) {
      text.value = label;
      text.focus();
      return;
    }
    setMessage(
      "This control requires an online service or a screen that wasn’t included in the offline copy.",
    );
  }
  function drag(e: DragEvent) {
    e.preventDefault();
    main.querySelector(".file-dropzone")?.setAttribute("data-dragging", "true");
  }
  function leave() {
    main.querySelector(".file-dropzone")?.removeAttribute("data-dragging");
  }
  function drop(e: DragEvent) {
    e.preventDefault();
    leave();
    void load(Array.from(e.dataTransfer?.files || []));
  }
  main.addEventListener("click", click);
  main.addEventListener("change", change);
  main.addEventListener("dragover", drag);
  main.addEventListener("dragleave", leave);
  main.addEventListener("drop", drop);
  return () => {
    clearReviews?.();
    if (search) search.oninput = null;
    main.removeEventListener("click", click);
    main.removeEventListener("change", change);
    main.removeEventListener("dragover", drag);
    main.removeEventListener("dragleave", leave);
    main.removeEventListener("drop", drop);
  };
}
