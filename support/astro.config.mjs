// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { components, customCss, head, logo, vite } from "../shared/starlight-common.mjs";

const collection = (label, directory) => ({ label, collapsed: true, items: [{ autogenerate: { directory } }] });

export default defineConfig({
  site: "https://support.harmoniclabs.io",
  vite,
  integrations: [
    starlight({
      title: "Help Center",
      description: "Answers and how-to guides for Kaos, Tyko, Celeste Companion, plans, teams, and privacy.",
      logo,
      favicon: "/favicon.png",
      head,
      customCss,
      components,
      lastUpdated: true,
      sidebar: [
        collection("Get started", "get-started"),
        collection("Kaos", "kaos"),
        collection("Tyko", "tyko"),
        collection("Celeste Companion", "companion"),
        collection("Models and your computer", "models"),
        collection("Plans and billing", "plans-and-billing"),
        collection("Teams and admin", "teams"),
        collection("Connectors", "connectors"),
        collection("Privacy, data, and learning", "privacy"),
        collection("Troubleshooting", "troubleshooting"),
      ],
    }),
  ],
});
