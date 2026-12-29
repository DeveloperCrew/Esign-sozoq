import { PDFDocument, degrees } from "pdf-lib";
import type { PDFDocumentProxy } from "pdfjs-dist";

export type Mark = {
  id: number;
  page: number;
  image: string;
  x: number;
  y: number;
  width: number;
  aspect: number;
};
export async function asPdf(file: File) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (/\.pdf$/i.test(file.name)) return bytes;
  const doc = await PDFDocument.create();
  const img = await (/\.png$/i.test(file.name)
    ? doc.embedPng(bytes)
    : doc.embedJpg(bytes));
  const size = img.scale(Math.min(1, 1200 / Math.max(img.width, img.height)));
  doc.addPage([size.width, size.height]).drawImage(img, size);
  return doc.save();
}
export async function signPdf(
  bytes: Uint8Array,
  preview: PDFDocumentProxy,
  marks: Mark[],
) {
  const doc = await PDFDocument.load(bytes);
  for (const mark of marks) {
    const page = doc.getPage(mark.page - 1);
    const viewport = (await preview.getPage(mark.page)).getViewport({
      scale: 1,
    });
    const width = mark.width * viewport.width;
    const height = width / mark.aspect;
    // Convert the lower-left corner from the displayed crop box to PDF coordinates.
    const [x, y] = viewport.convertToPdfPoint(
      mark.x * viewport.width,
      mark.y * viewport.height + height,
    );
    page.drawImage(await doc.embedPng(mark.image), {
      x,
      y,
      width: width / viewport.userUnit,
      height: height / viewport.userUnit,
      rotate: degrees(viewport.rotation),
    });
  }
  return doc.save();
}
