import type { Metadata } from "next";

const DEFAULT_SITE_URL = "http://localhost:3000";
const DEFAULT_DESCRIPTION =
  "رستوران‌های زنجیره‌ای ترخینه؛ سفارش آنلاین غذا و مشاهده شعب.";
const DEFAULT_OG_IMAGE = "/images/hero/hero-1.png";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL;
export const metadataBase = new URL(siteUrl);

const apiOrigin = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/api\/?$/, "");

export function getSiteAssetUrl(path: string) {
  return new URL(path, metadataBase).toString();
}

export function getMediaUrl(path: string | null | undefined) {
  if (!path) return undefined;

  try {
    return new URL(path).toString();
  } catch {
    const baseUrl = path.startsWith("/uploads/") && apiOrigin ? apiOrigin : siteUrl;
    return new URL(path.startsWith("/") ? path : `/${path}`, baseUrl).toString();
  }
}

export function createPublicMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_OG_IMAGE,
}: {
  title: string;
  description?: string;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    openGraph: {
      type: "website",
      locale: "fa_IR",
      siteName: "ترخینه",
      title,
      description,
      images: [
        {
          url: getMediaUrl(image) ?? getSiteAssetUrl(DEFAULT_OG_IMAGE),
          alt: title,
        },
      ],
    },
  };
}
