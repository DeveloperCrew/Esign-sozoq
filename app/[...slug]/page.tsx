import { OfflinePage } from "@/features/offline/OfflinePage";
import { lookupPage, loadPage } from "@/features/offline/server";

type Props = PageProps<"/[...slug]">;

export async function generateMetadata({ params }: Props) {
  const { title } = lookupPage((await params).slug);
  return { title, description: title };
}

export default async function Page({ params }: Props) {
  const content = await loadPage((await params).slug);
  return <OfflinePage key={content.route} {...content} />;
}
