import { shareImage } from "@/lib/og";

export const alt = "Öznur Yılmaz, Senior Frontend Developer, Istanbul";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareImage("en");
}
