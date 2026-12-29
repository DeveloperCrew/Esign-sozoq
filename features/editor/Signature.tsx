import { useRef, useState, type PointerEvent } from "react";
import { Image as ImageIcon, PenLine, Type, X, Upload } from "lucide-react";
import { handwriting, typefaces } from "./editorFonts";
import { trim } from "./trim";

export type InsertTool = "Sign" | "Text" | "Image" | "Date";
type Props = {
  tool: InsertTool;
  save: (image: string, aspect: number) => void;
  cancel: () => void;
};
const inks = ["#0d0d0d", "#174da4", "#bf3035"];
const tabs = [
  { label: "Draw", Icon: PenLine },
  { label: "Image", Icon: ImageIcon },
  { label: "Type", Icon: Type },
];
const family = (name: string) =>
  name === "Inter" ? "Inter" : '"Editor ' + name + '"';

export function Signature({ tool, save, cancel }: Props) {
  const [mode, setMode] = useState<string>(tool === "Sign" ? "Draw" : tool);
  const canvas = useRef<HTMLCanvasElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(
    tool === "Date" ? new Date().toLocaleDateString() : "",
  );
  const [ink, setInk] = useState(inks[0]);
  const [face, setFace] = useState(tool === "Sign" ? handwriting[0] : "Inter");
  const [filled, setFilled] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const drawing = useRef(false);
  const typed = mode !== "Draw" && mode !== "Image";
  function clear() {
    canvas.current?.getContext("2d")?.clearRect(0, 0, 1200, 600);
    setError("");
    setFilled(false);
    setName("");
  }
  function draw(e: PointerEvent<HTMLCanvasElement>, start = false) {
    if (mode !== "Draw" || (!start && !drawing.current)) return;
    const target = e.currentTarget,
      rect = target.getBoundingClientRect();
    const ctx = target.getContext("2d")!;
    const x = ((e.clientX - rect.left) * target.width) / rect.width,
      y = ((e.clientY - rect.top) * target.height) / rect.height;
    if (start) {
      drawing.current = true;
      target.setPointerCapture(e.pointerId);
      ctx.beginPath();
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = ink;
      ctx.moveTo(x, y);
      setFilled(true);
    }
    ctx.lineTo(x, y);
    ctx.stroke();
  }
  async function upload(file?: File) {
    if (!file) return;
    clear();
    setPending(true);
    try {
      const image = await createImageBitmap(file);
      const scale = Math.min(1200 / image.width, 600 / image.height);
      canvas.current
        ?.getContext("2d")
        ?.drawImage(
          image,
          (1200 - image.width * scale) / 2,
          (600 - image.height * scale) / 2,
          image.width * scale,
          image.height * scale,
        );
      image.close();
      setFilled(true);
    } catch {
      setError("Choose a PNG or JPEG image.");
    } finally {
      setPending(false);
    }
  }
  async function apply() {
    const pad = canvas.current!;
    setPending(true);
    try {
      if (typed) {
        const ctx = pad.getContext("2d")!;
        ctx.clearRect(0, 0, pad.width, pad.height);
        const font = "156px " + family(face);
        await document.fonts.load(font, name);
        ctx.fillStyle = ink;
        ctx.font = font;
        ctx.textBaseline = "middle";
        ctx.textAlign = "center";
        ctx.fillText(name.trim(), 600, 290, 1090);
      }
      const image = trim(pad);
      if (!image) {
        setError("Add a signature, image or text first.");
        return;
      }
      save(image.toDataURL(), image.width / image.height);
    } catch {
      setError("Could not load the font. Choose another style.");
    } finally {
      setPending(false);
    }
  }
  return (
    <div
      className="signature-shade"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) cancel();
      }}
    >
      <section
        className="signature-box"
        role="dialog"
        aria-modal="true"
        aria-label={"Add " + (tool === "Sign" ? "Signature" : tool)}
      >
        <header>
          <h2>{tool === "Sign" ? "Add Signature" : "Add " + tool}</h2>
          <button onClick={cancel} aria-label="Close">
            <X size={19} />
          </button>
        </header>
        {tool === "Sign" && (
          <div className="signature-tabs" role="tablist">
            {tabs.map(({ label, Icon }) => (
              <button
                role="tab"
                aria-selected={mode === label}
                key={label}
                disabled={pending}
                onClick={() => {
                  clear();
                  setMode(label);
                }}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        )}
        <div className="signature-content">
          <div
            className="signature-pad"
            data-mode={mode}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (mode === "Image") void upload(e.dataTransfer.files[0]);
            }}
          >
            <canvas
              ref={canvas}
              width={1200}
              height={600}
              hidden={typed}
              onPointerDown={(e) => draw(e, true)}
              onPointerMove={(e) => draw(e)}
              onLostPointerCapture={() => (drawing.current = false)}
            />
            {mode === "Draw" && !filled && (
              <span>Draw your signature here</span>
            )}
            {mode === "Image" && (
              <>
                <input
                  hidden
                  ref={picker}
                  type="file"
                  accept="image/png,image/jpeg"
                  onChange={(e) => {
                    void upload(e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
                {!filled && (
                  <button
                    className="image-picker"
                    onClick={() => picker.current?.click()}
                  >
                    <Upload size={24} />
                    Choose an image or drop it here
                  </button>
                )}
              </>
            )}
            {typed && (
              <input
                autoFocus
                value={name}
                maxLength={160}
                placeholder={
                  mode === "Type"
                    ? "Type your name"
                    : "Enter " + mode.toLowerCase()
                }
                style={{ fontFamily: family(face), color: ink }}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && name.trim() && !pending)
                    void apply();
                }}
              />
            )}
          </div>
          <div className="ink-options">
            {mode !== "Image" &&
              inks.map((color, i) => (
                <button
                  key={color}
                  aria-label={["Black", "Blue", "Red"][i]}
                  aria-pressed={color === ink}
                  style={{ backgroundColor: color }}
                  onClick={() => {
                    setInk(color);
                    if (mode === "Draw") {
                      const ctx = canvas.current!.getContext("2d")!;
                      ctx.save();
                      ctx.globalCompositeOperation = "source-in";
                      ctx.fillStyle = color;
                      ctx.fillRect(0, 0, 1200, 600);
                      ctx.restore();
                    }
                  }}
                />
              ))}
            {typed && (
              <select
                aria-label="Font"
                value={face}
                onChange={(e) => setFace(e.target.value)}
              >
                {(mode === "Type" ? handwriting : typefaces).map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            )}
            <button onClick={clear} disabled={pending}>
              Clear
            </button>
          </div>
          {error && <p role="alert">{error}</p>}
        </div>
        <footer>
          <button onClick={cancel}>Cancel</button>
          <button
            className="primary"
            disabled={pending || (typed ? !name.trim() : !filled)}
            onClick={apply}
          >
            {tool === "Sign" ? "Sign" : "Add"}
          </button>
        </footer>
      </section>
    </div>
  );
}
