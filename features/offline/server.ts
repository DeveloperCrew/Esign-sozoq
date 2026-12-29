import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { gunzipSync } from "node:zlib";
import { notFound } from "next/navigation";
import index from "@/offline/index.json";
import forms from "@/offline/catalog.json";

const pages = new Map(Object.entries(index.pages));
const labels = new Map(Object.entries(index.labels));
labels.set("/dashboard", "Dashboard");
const names = new Map(forms.map((row) => [row.href, row.label]));
export function lookupPage(slug: string[]) {
  const route = "/" + slug.join("/");
  const page = pages.get(route);
  const title = page?.title || names.get(route) || labels.get(route);
  if (!title) notFound();
  return { route, page, title };
}

export async function loadPage(slug: string[]) {
  const { route, page, title } = lookupPage(slug);
  // Only manifest entries can select local files. Page snapshots contain sanitized main content.
  const markup = page
    ? gunzipSync(
        await readFile(
          path.join(process.cwd(), "offline", "pages", page.slug + ".gz"),
        ),
      ).toString("utf8")
    : null;
  const catalog =
    route === "/forms"
      ? forms
      : route === "/agreements"
        ? forms.filter((f) => f.href.endsWith("/agreement-wizard"))
        : [];
  const tool =
    page?.tool ||
    (names.has(route) || route.startsWith("/forms/") ? route.slice(1) : null);

  return { route, title, tool, markup, catalog };
}
