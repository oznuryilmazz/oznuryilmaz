import SiteLayout, { siteMetadata, siteViewport } from "@/components/SiteLayout";
import { toLang, translated } from "@/i18n";

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

// Only /tr and /de exist; anything else is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => translated.map((lang) => ({ lang }));

export const viewport = siteViewport;
export const generateMetadata = async ({ params }: Omit<Props, "children">) => siteMetadata(toLang((await params).lang));

export default async function Layout({ children, params }: Props) {
  return <SiteLayout lang={toLang((await params).lang)}>{children}</SiteLayout>;
}
