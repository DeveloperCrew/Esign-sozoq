import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";

type Props = {
  pdf: PDFDocumentProxy;
  page: number;
  small?: boolean;
  onReady?: (ratio: number) => void;
  onError?: (failed: boolean) => void;
};

export function PageCanvas({ pdf, page, small, onReady, onError }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(!small);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!small) return;
    const watcher = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "260px" },
    );
    watcher.observe(canvas.current!);
    return () => watcher.disconnect();
  }, [small]);
  useEffect(() => {
    if (!visible) return;
    let cancelled = false,
      render: RenderTask | undefined;
    const target = canvas.current!;
    setFailed(false);
    pdf
      .getPage(page)
      .then(async (pdfPage) => {
        if (cancelled) return;
        const { width, height } = pdfPage.getViewport({ scale: 1 });
        const viewport = pdfPage.getViewport({
          scale: Math.min(
            (small ? 260 : 2020) / width,
            (small ? 440 : 3200) / height,
          ),
        });
        target.width = Math.max(1, Math.round(viewport.width));
        target.height = Math.max(1, Math.round(viewport.height));
        if (small) target.style.aspectRatio = String(width / height);
        render = pdfPage.render({ canvas: target, viewport });
        await render.promise;
        if (!cancelled) onReady?.(width / height);
      })
      .catch(() => {
        if (!cancelled) {
          setFailed(true);
          onError?.(true);
        }
      });
    return () => {
      cancelled = true;
      render?.cancel();
      if (small) {
        target.width = 0;
        target.height = 0;
      }
    };
  }, [visible, page, pdf, small, onReady, onError]);
  return (
    <>
      <canvas ref={canvas} aria-label={"Page " + page} hidden={failed} />
      {failed && <span role="alert">Preview unavailable</span>}
    </>
  );
}
