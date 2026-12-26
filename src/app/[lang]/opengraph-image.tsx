import { toLang } from "@/i18n";
import { shareImage } from "@/lib/og";

export const alt = "Öznur Yılmaz, Senior Frontend Developer, Istanbul";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  return shareImage(toLang((await params).lang));
}
