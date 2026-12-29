import { useRef, useState } from "react";
import type { Mark } from "./document";

// Keep a single snapshot per gesture, including continuous drags and slider changes.
export function useMarks() {
  const [marks, setMarks] = useState<Mark[]>([]);
  const history = useRef<{
    past: Mark[][];
    future: Mark[][];
    gesture: boolean;
  }>({ past: [], future: [], gesture: false });
  const h = history.current;
  function commit(next: Mark[], gesture = false) {
    if (!gesture || !h.gesture) {
      h.past.push(marks);
      if (h.past.length > 100) h.past.shift();
      h.future = [];
    }
    h.gesture = gesture;
    setMarks(next);
  }
  function travel(undo: boolean) {
    const from = undo ? h.past : h.future;
    const to = undo ? h.future : h.past;
    const snapshot = from.pop();
    if (snapshot) {
      to.push(marks);
      setMarks(snapshot);
      h.gesture = false;
    }
  }
  return {
    marks,
    commit,
    canUndo: h.past.length > 0,
    canRedo: h.future.length > 0,
    undo: () => travel(true),
    redo: () => travel(false),
    end: () => {
      h.gesture = false;
    },
  };
}
