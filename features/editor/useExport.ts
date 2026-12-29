import { useEffect, useState, type RefObject } from "react";
import { signPdf, type Mark } from "./document";
import type { Source } from "./useDocument";

export type Output = "Download" | "Print" | "Share";

export function useExport(
  fileName: string,
  source: Source | undefined,
  marks: Mark[],
  dialog: RefObject<HTMLDialogElement | null>,
) {
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [name, setName] = useState(fileName.replace(/\.[^.]+$/, ""));
  const valid = !!name.trim() && !/[\\/:*?"<>|]/.test(name);
  const disabled = !source || !valid || saving;

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 4500);
    return () => clearTimeout(timer);
  }, [notice]);

  async function output(action: Output) {
    if (!source || disabled) return;
    setSaving(true);

    try {
      const bytes = marks.length
        ? await signPdf(source.bytes, source.preview, marks)
        : source.bytes;
      const result = new File(
        [new Uint8Array(bytes)],
        name.trim().replace(/\.pdf$/i, "") +
          (marks.length ? "-signed" : "") +
          ".pdf",
        { type: "application/pdf" },
      );
      if (action === "Share") {
        if (!navigator.canShare?.({ files: [result] })) {
          setNotice(
            "File sharing is unavailable here. Download the PDF to share it.",
          );
          return;
        }
        await navigator.share({ files: [result], title: result.name });
        return;
      }
      const url = URL.createObjectURL(result);
      if (action === "Download") {
        const link = document.createElement("a");
        link.href = url;
        link.download = result.name;
        link.click();
      } else {
        const frame = document.createElement("iframe");
        frame.title = "Print PDF";
        frame.className = "print-frame";
        frame.onload = () => {
          try {
            frame.contentWindow?.print();
          } catch {
            setNotice("Download the file to print it with your PDF viewer.");
          }
        };
        frame.src = url;
        dialog.current?.appendChild(frame);
        window.setTimeout(() => frame.remove(), 120000);
      }
      window.setTimeout(() => URL.revokeObjectURL(url), 120000);
    } catch (e) {
      if (!(e instanceof Error && e.name === "AbortError"))
        setNotice(
          "Could not " +
            action.toLowerCase() +
            " this document. Check your file and try again.",
        );
    } finally {
      setSaving(false);
    }
  }

  return { name, setName, valid, saving, disabled, notice, output };
}
