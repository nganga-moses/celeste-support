/** Settings both Harmonic Labs Starlight sites share. */
export const head = [
  { tag: "link", attrs: { rel: "preconnect", href: "https://fonts.googleapis.com" } },
  { tag: "link", attrs: { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" } },
  {
    tag: "link",
    attrs: {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@8..144,400..700&family=JetBrains+Mono:wght@400;500&display=swap",
    },
  },
];

export const logo = { src: "../shared/logo.png", alt: "Harmonic Labs" };

export const components = {
  SocialIcons: "./src/components/SocialIcons.astro",
  ThemeSelect: "./src/components/ThemeSelect.astro",
};

export const customCss = ["../shared/theme.css"];

/** Lets the dev server read the shared folder outside each site's root. */
export const vite = { server: { fs: { allow: [".."] } } };
