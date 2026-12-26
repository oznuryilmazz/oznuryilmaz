import SitePage from "@/components/SitePage";
import { toLang } from "@/i18n";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  return <SitePage lang={toLang((await params).lang)} />;
}
