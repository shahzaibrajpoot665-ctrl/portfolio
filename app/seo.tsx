import type { Metadata } from "next";
import { profile } from "./data";

const host =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const base = new URL(
  process.env.SITE_URL || (host ? "https://" + host : "http://localhost:3000"),
);
export const absolute = (path: string) => new URL(path, base).href;
export function pageMeta(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: profile.name,
      type: "website",
      images: [
        {
          url: "/share.png",
          width: 1200,
          height: 630,
          alt: profile.name + " — " + profile.role,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/share.png"],
    },
  };
}
export const person = {
  "@type": "Person",
  "@id": absolute("/#person"),
  name: profile.name,
  jobTitle: profile.role,
  url: base.href,
  knowsLanguage: profile.languages,
};
export function Schema({ value }: { value: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...value,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
