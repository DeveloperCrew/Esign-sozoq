import { useRef, useState, useEffect, type PointerEvent } from "react";
export function useCarousel(total: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(3);
  const [offset, setOffset] = useState(0);
  const origin = useRef<number | null>(null);
  const moving = useRef(false);
  useEffect(() => {
    const el = ref.current!;
    function measure() {
      const count = Math.round(
        el.clientWidth / el.children[0].getBoundingClientRect().width,
      );
      if (!Number.isFinite(count) || count < 1) return;
      setVisible(count);
      setIndex((i) => Math.min(i, total - count));
    }
    const watcher = new ResizeObserver(measure);
    watcher.observe(el);
    watcher.observe(el.children[0]);
    measure();
    return () => watcher.disconnect();
  }, [total]);
  const end = total - visible;
  function move(delta: number) {
    setIndex((i) => Math.max(0, Math.min(i + delta, end)));
  }
  function control(delta: number, disabled: boolean) {
    return {
      onClick: () => move(delta),
      disabled,
      "data-disabled": disabled || undefined,
    };
  }
  return {
    prev: control(-1, index === 0),
    next: control(1, index >= end),
    track: {
      ref,
      style: {
        transform:
          "translate3d(calc(" +
          (-index * 100) / visible +
          "% + " +
          offset +
          "px),0,0)",
        transition: offset ? "none" : undefined,
      },
      onPointerDown(e: PointerEvent) {
        if (e.button === 0) {
          origin.current = e.clientX;
          moving.current = false;
        }
      },
      onPointerMove(e: PointerEvent) {
        if (origin.current === null) return;
        const d = e.clientX - origin.current;
        if (Math.abs(d) > 8 || moving.current) {
          moving.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          const atEdge = (index === 0 && d > 0) || (index === end && d < 0);
          setOffset(Math.round(atEdge ? d * 0.35 : d));
        }
      },
      onPointerUp() {
        const width = (ref.current?.offsetWidth ?? 0) / visible;
        if (width && Math.abs(offset) > width * 0.2) move(offset < 0 ? 1 : -1);
        setOffset(0);
        origin.current = null;
      },
      onPointerCancel() {
        origin.current = null;
        setOffset(0);
      },
      onClickCapture(e: React.MouseEvent) {
        if (moving.current && e.detail) e.preventDefault();
      },
    },
  };
}
