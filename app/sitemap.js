const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || process.env.RENDER_EXTERNAL_URL || "";

export default function sitemap() {
  if (!siteUrl) {
    return [];
  }

  return [
    {
      url: new URL("/", siteUrl).toString(),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
