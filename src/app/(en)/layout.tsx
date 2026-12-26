import SiteLayout, { siteMetadata, siteViewport } from "@/components/SiteLayout";

export const viewport = siteViewport;
export const metadata = siteMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="en">{children}</SiteLayout>;
}
