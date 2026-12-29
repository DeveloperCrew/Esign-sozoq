import { useState } from "react";
import type { Mark } from "./document";
import { useMarks } from "./useMarks";

const clamp = (v: number, max: number) => Math.max(0, Math.min(max, v));

// Positions and widths are fractions of the page, independent of the zoom level.
export function useAnnotations(page: number, ratio: number) {
  const { marks, commit, end, undo, redo, canUndo, canRedo } = useMarks();
  const [selected, setSelected] = useState<number>();
  const current = marks.find((m) => m.id === selected && m.page === page);

  function insert(
    image: string,
    aspect: number,
    width = 0.28,
    x = 0.5,
    y = 0.5,
  ) {
    if (!ratio) return;
    const w = Math.min(width, (0.6 * aspect) / ratio, 0.98);
    const h = (w * ratio) / aspect;
    const mark = {
      image,
      aspect,
      width: w,
      page,
      id: Date.now(),
      x: clamp(x - w / 2, 1 - w),
      y: clamp(y - h / 2, 1 - h),
    };
    commit([...marks, mark]);
    setSelected(mark.id);
  }
  function stamp(kind: "Check" | "Highlight") {
    const pad = document.createElement("canvas");
    pad.width = kind === "Check" ? 128 : 640;
    pad.height = kind === "Check" ? 128 : 70;
    const ctx = pad.getContext("2d")!;
    if (kind === "Check") {
      ctx.strokeStyle = "#101418";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.moveTo(12, 72);
      ctx.lineTo(47, 103);
      ctx.lineTo(116, 23);
      ctx.stroke();
    } else {
      ctx.fillStyle = "rgba(255,220,0,.42)";
      ctx.fillRect(0, 0, pad.width, pad.height);
    }
    insert(
      pad.toDataURL(),
      pad.width / pad.height,
      kind === "Check" ? 0.04 : 0.22,
    );
  }
  function update(
    m: Mark,
    x: number,
    y: number,
    width = m.width,
    gesture = true,
  ) {
    const next = {
      ...m,
      width,
      x: clamp(x, 1 - width),
      y: clamp(y, 1 - (width * ratio) / m.aspect),
    };
    commit(
      marks.map((item) => (item.id === m.id ? next : item)),
      gesture,
    );
  }
  function remove() {
    commit(marks.filter((m) => m !== current));
    setSelected(undefined);
  }

  return {
    marks,
    current,
    selected,
    setSelected,
    insert,
    stamp,
    update,
    remove,
    end,
    undo,
    redo,
    canUndo,
    canRedo,
  };
}

export type Annotations = ReturnType<typeof useAnnotations>;
