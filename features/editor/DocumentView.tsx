import { useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";
import { PageCanvas } from "./PageCanvas";
import type { Source } from "./useDocument";
import type { Annotations } from "./useAnnotations";

type Props = {
  source?: Source;
  error: string;
  page: number;
  ratio: number;
  railOpen: boolean;
  annotations: Annotations;
  setPage: (page: number) => void;
  setRatio: (ratio: number) => void;
  collapseMobileRail: () => void;
  close: () => void;
};

export function DocumentView({
  source,
  error,
  page,
  ratio,
  railOpen,
  annotations,
  setPage,
  setRatio,
  collapseMobileRail,
  close,
}: Props) {
  const { marks, current, selected, setSelected, insert, update, remove, end } =
    annotations;
  const rail = useRef<HTMLElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(100);
  const [pageError, setPageError] = useState(false);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const count = source?.preview.numPages ?? 0;

  useEffect(() => {
    if (railOpen)
      rail.current
        ?.querySelector('[aria-current="page"]')
        ?.scrollIntoView({ block: "nearest" });
  }, [page, railOpen, count]);

  function go(to: number) {
    if (to < 1 || to > count) return;
    if (to !== page) {
      setPageError(false);
      setRatio(0);
      setPage(to);
      setSelected(undefined);
      stage.current?.scrollTo(0, 0);
    }
    collapseMobileRail();
  }

  return (
    <div className="workspace-body">
      {railOpen && source && (
        <aside
          className="thumbnail-rail"
          ref={rail}
          aria-label="Page thumbnails"
        >
          {Array.from({ length: count }, (_, index) => (
            <button
              key={index}
              aria-label={"Go to page " + (index + 1)}
              aria-current={page === index + 1 ? "page" : undefined}
              onClick={() => go(index + 1)}
            >
              <span className="thumbnail">
                <PageCanvas pdf={source.preview} page={index + 1} small />
                {marks
                  .filter((m) => m.page === index + 1)
                  .map((m) => (
                    <img
                      key={m.id}
                      src={m.image}
                      alt=""
                      style={{
                        left: m.x * 100 + "%",
                        top: m.y * 100 + "%",
                        width: m.width * 100 + "%",
                      }}
                    />
                  ))}
              </span>
              {index + 1}
            </button>
          ))}
        </aside>
      )}
      <div
        className="document-area"
        onPointerDown={(e) => {
          if (!(e.target as Element).closest(".placed-mark,.selection-tools"))
            setSelected(undefined);
          collapseMobileRail();
        }}
      >
        <div className="paper-area" ref={stage}>
          {error || pageError ? (
            <div className="file-error" role="alert">
              {error ||
                "This page could not be displayed. Try another page or document."}
              <button className="primary" onClick={close}>
                Choose another file
              </button>
            </div>
          ) : (
            !ratio && (
              <div className="document-progress" role="status">
                <span />
                Opening document…
              </div>
            )
          )}
          {source && (
            <div
              className="paper"
              ref={paper}
              style={{
                width: zoom + "%",
                maxWidth: 8.25 * zoom + "px",
                visibility: ratio ? "visible" : "hidden",
              }}
            >
              <PageCanvas
                key={page}
                pdf={source.preview}
                page={page}
                onReady={setRatio}
                onError={setPageError}
              />
              {ratio > 0 &&
                marks
                  .filter((m) => m.page === page)
                  .map((m) => (
                    <button
                      key={m.id}
                      aria-pressed={selected === m.id}
                      aria-label="Move annotation"
                      className="placed-mark"
                      style={{
                        left: m.x * 100 + "%",
                        top: m.y * 100 + "%",
                        width: m.width * 100 + "%",
                      }}
                      onFocus={() => setSelected(m.id)}
                      onPointerDown={(e) => {
                        e.currentTarget.setPointerCapture(e.pointerId);
                        setSelected(m.id);
                        const rect = e.currentTarget.getBoundingClientRect();
                        drag.current = {
                          x: e.clientX - rect.left,
                          y: e.clientY - rect.top,
                        };
                      }}
                      onPointerMove={(e) => {
                        if (
                          !drag.current ||
                          !e.currentTarget.hasPointerCapture(e.pointerId)
                        )
                          return;
                        const rect = paper.current!.getBoundingClientRect();
                        update(
                          m,
                          (e.clientX - rect.left - drag.current.x) / rect.width,
                          (e.clientY - rect.top - drag.current.y) / rect.height,
                        );
                      }}
                      onLostPointerCapture={() => {
                        drag.current = null;
                        end();
                      }}
                    >
                      <img src={m.image} draggable={false} alt="" />
                    </button>
                  ))}
            </div>
          )}
        </div>
        {current && ratio > 0 && (
          <div className="selection-tools">
            <label>
              Size{" "}
              <input
                type="range"
                min={0.01}
                max={Math.min(0.98, (0.98 * current.aspect) / ratio)}
                step={0.005}
                value={current.width}
                onChange={(e) =>
                  update(current, current.x, current.y, e.target.valueAsNumber)
                }
                onPointerUp={end}
                onKeyUp={end}
                onBlur={end}
              />
            </label>
            <button
              aria-label="Duplicate"
              title="Duplicate"
              onClick={() =>
                insert(
                  current.image,
                  current.aspect,
                  current.width,
                  current.x + current.width / 2 + 0.03,
                  current.y +
                    (current.width * ratio) / current.aspect / 2 +
                    0.035,
                )
              }
            >
              <Copy />
            </button>
            <button aria-label="Remove" title="Remove" onClick={remove}>
              <Trash2 />
            </button>
            <button
              aria-label="Finish placement"
              onClick={() => setSelected(undefined)}
            >
              <Check />
            </button>
          </div>
        )}
        {source && (
          <div className="view-options">
            <button
              aria-label="Previous page"
              disabled={page <= 1}
              onClick={() => go(page - 1)}
            >
              <ChevronLeft />
            </button>
            <span>
              {page} / {count}
            </span>
            <button
              aria-label="Next page"
              disabled={page >= count}
              onClick={() => go(page + 1)}
            >
              <ChevronRight />
            </button>
            <button
              aria-label="Zoom out"
              disabled={zoom <= 50}
              onClick={() => setZoom(zoom - 25)}
            >
              <Minus />
            </button>
            <button aria-label="Reset zoom" onClick={() => setZoom(100)}>
              {zoom}%
            </button>
            <button
              aria-label="Zoom in"
              disabled={zoom >= 300}
              onClick={() => setZoom(zoom + 25)}
            >
              <Plus />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
