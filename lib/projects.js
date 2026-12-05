import {GITHUB_URL} from "./site.js";

// Shown on the home page and on /projects.
export const FEATURED_PROJECT = {
    title: "Breathe",
    kicker: "ANDROID · KOTLIN · JETPACK COMPOSE",
    description: "A calm, offline breathing app. Four rhythms, three visual guides — an orb, a tide, a trace of light — and badges you can never lose.",
    image: "/projects/breathe-lake.webp",
    icon: "/projects/breathe-icon.webp",
    href: "https://play.google.com/store/apps/details?id=com.jaskaransethy.breathe",
    cta: "Get it on Google Play",
};

// `crop` mirrors the image fill transform in the design: size and offset as fractions of the frame. `posts` names the
// blog posts on the same subject; each of those posts links back to the project.
export const PROJECTS = [
    {
        title: "Insight Extractor",
        kicker: "NLP · WEB TOOL",
        description: "Product Insights in the browser: paste feedback or a product link, get every opinion by topic and sentiment.",
        image: "/projects/insight-dark.jpg",
        crop: {w: 1, h: 1, x: 0, y: 0}, // Made for the card, so shown whole.
        href: "/games/insight-extractor",
    },
    {
        title: "Mermaid Nixie",
        kicker: "OBSIDIAN PLUGIN",
        description: "Vault-wide Mermaid layouts: the ELK engine, right-angle edges and spacing that actually applies.",
        image: "/projects/mermaid-dark.jpg",
        crop: {w: 1.724, h: 1.724, x: -0.345, y: -0.310},
        href: `${GITHUB_URL}/obsidian-mermaid-nixie`,
        posts: ["thoughts-on-obsidian-one-week-in"],
    },
    {
        title: "Nested List Numbers",
        kicker: "OBSIDIAN PLUGIN",
        description: "Numbered lists that know their parents, so item 1 under 2.2 reads as 2.2.1.",
        image: "/projects/nested-dark.jpg",
        crop: {w: 1.667, h: 1.667, x: -0.317, y: -0.167},
        href: `${GITHUB_URL}/obsidian-nested-list-numbers`,
        posts: ["thoughts-on-obsidian-one-week-in"],
    },
    {
        title: "EncorePpuccin",
        kicker: "OBSIDIAN THEME",
        description: "FastPpuccin with a few of Encore's touches: a logo divider, a pill sidebar switcher and headings in your accent colour.",
        image: "/projects/encoreppuccin-dark.jpg",
        crop: {w: 1, h: 1, x: 0, y: 0}, // Cropped to the card's shape from the theme's own screenshot.
        href: `${GITHUB_URL}/obsidian-encoreppuccin`,
        posts: ["thoughts-on-obsidian-one-week-in"],
    },
    {
        title: "Mobile Layout for Old Reddit",
        kicker: "FIREFOX EXTENSION",
        description: "Old Reddit, made for a phone: a sticky top bar with a ☰ drawer, compact posts, and comment threads that collapse with a tap.",
        image: "/projects/old-reddit-mobile.jpg",
        crop: {w: 1, h: 1, x: 0, y: 0}, // Made for the card, so shown whole.
        href: "https://addons.mozilla.org/firefox/addon/mobile-layout-for-old-reddit/",
    },
];
