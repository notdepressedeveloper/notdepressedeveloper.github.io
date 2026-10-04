export const siteConfig = {
  name: "notDepresseDeveloper",
  title: "notDepresseDeveloper",
  tagline: "Coding, QA, side projects and livestreams.",
  defaultDescription:
    "notDepresseDeveloper. Coding, QA, side projects, livestreams and a penguin that keeps showing up.",
  siteUrl: "https://notdepressed.dev",
  email: "notdepressedeveloper@gmail.com",
  github: "https://github.com/sevilayerkan",
  medium: "https://medium.com/@notdepressedeveloper",
  twitch: {
    url: "https://www.twitch.tv/notdepressedeveloper",
    handle: "notDepresseDeveloper",
  },
  kick: {
    url: "https://kick.com/notdepressedev",
    handle: "notDepresseDev",
  },
  // Add public/og-default.png, then set defaultOgImageReady to true.
  defaultOgImage: "/og-default.png",
  defaultOgImageReady: false,
} as const;

export type ContactLinkKey = "email" | "twitch" | "kick" | "github" | "medium";
export type StreamingLinkKey = "twitch" | "kick";

export function emailHref(): string {
  return `mailto:${siteConfig.email}`;
}

export function isConfigured(value: string): boolean {
  return value.trim() !== "" && !value.includes("CHANGE_ME");
}

export function siteHostname(): string {
  try {
    return new URL(siteConfig.siteUrl).hostname;
  } catch {
    return siteConfig.siteUrl;
  }
}

export function contactLinks(): Array<{
  key: ContactLinkKey;
  href: string;
  detail: string;
  external: boolean;
}> {
  return [
    {
      key: "email",
      href: emailHref(),
      detail: siteConfig.email,
      external: false,
    },
    {
      key: "twitch",
      href: siteConfig.twitch.url,
      detail: siteConfig.twitch.handle,
      external: true,
    },
    {
      key: "kick",
      href: siteConfig.kick.url,
      detail: siteConfig.kick.handle,
      external: true,
    },
    {
      key: "github",
      href: siteConfig.github,
      detail: "github.com/sevilayerkan",
      external: true,
    },
    {
      key: "medium",
      href: siteConfig.medium,
      detail: "medium.com/@notdepressedeveloper",
      external: true,
    },
  ];
}

export function streamingLinks(): Array<{
  key: StreamingLinkKey;
  href: string;
  handle: string;
}> {
  return [
    {
      key: "twitch",
      href: siteConfig.twitch.url,
      handle: siteConfig.twitch.handle,
    },
    {
      key: "kick",
      href: siteConfig.kick.url,
      handle: siteConfig.kick.handle,
    },
  ];
}
