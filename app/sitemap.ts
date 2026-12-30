import type { MetadataRoute } from "next";
import { projects, projectPath } from "./data";
import { absolute } from "./seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map(projectPath), "/resume"].map((path) => ({
    url: absolute(path),
  }));
}
