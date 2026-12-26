// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { components, customCss, head, logo, vite } from "../shared/starlight-common.mjs";

export default defineConfig({
  site: "https://platform.harmoniclabs.io",
  vite,
  integrations: [
    starlight({
      title: "Developer platform",
      description: "Build with Celeste: the OpenAI-compatible Celeste API, Celeste Engine for your own cloud, and Celeste Embodied for robots.",
      logo,
      favicon: "/favicon.png",
      head,
      customCss,
      components,
      lastUpdated: true,
      sidebar: [
        { label: "Get started", items: [{ autogenerate: { directory: "get-started" } }] },
        { label: "Build with Celeste", items: [{ autogenerate: { directory: "build" } }] },
        { label: "Celeste Engine", items: [{ autogenerate: { directory: "engine" } }] },
        { label: "Celeste Embodied", items: [{ autogenerate: { directory: "embodied" } }] },
        { label: "API reference", items: [{ autogenerate: { directory: "reference" } }] },
        { label: "Release notes", slug: "release-notes" },
      ],
    }),
  ],
});
