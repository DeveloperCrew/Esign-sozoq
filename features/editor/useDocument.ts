import { useEffect, useState } from "react";
import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentProxy,
} from "pdfjs-dist";
import { asPdf } from "./document";
GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.min.mjs";
export type Source = { preview: PDFDocumentProxy; bytes: Uint8Array };
export function useDocument(file: File) {
  const [source, setSource] = useState<Source>();
  const [error, setError] = useState("");
  useEffect(() => {
    let cancelled = false;
    let task: ReturnType<typeof getDocument> | undefined;
    asPdf(file)
      .then(async (bytes) => {
        if (cancelled) return;
        task = getDocument({
          data: bytes.slice(),
          cMapUrl: "/pdfjs/cmaps/",
          cMapPacked: true,
          standardFontDataUrl: "/pdfjs/standard_fonts/",
          wasmUrl: "/pdfjs/wasm/",
          iccUrl: "/pdfjs/iccs/",
        });
        const preview = await task.promise;
        if (!cancelled) setSource({ bytes, preview });
      })
      .catch(() => {
        if (!cancelled)
          setError(
            "This file cannot be opened. Choose a valid, unlocked PDF, JPEG or PNG.",
          );
      });
    return () => {
      cancelled = true;
      void task?.destroy();
    };
  }, [file]);
  return { source, error };
}
