import type { Metadata } from "next";
import {
  PROFILE,
  ROLES,
  SITE_UPDATED_AT,
  SITE_URL,
  WORK_ITEMS,
} from "@/data/portfolio";

export const SITE_TITLE = `${PROFILE.handle} — ${PROFILE.role}`;

export const SITE_DESCRIPTION =
  "ck0xDev (Chintan Kukadiya) — Web Developer, Frontend Developer, Designer & Video Editor in Surat, Gujarat. Building Studio Plexus and CPU language models.";

export function buildMetadata(): Metadata {
  const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const bingVerification = process.env.NEXT_PUBLIC_BING_VERIFICATION;
  const yandexVerification = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION;
  const hasVerification = Boolean(
    googleVerification || bingVerification || yandexVerification
  );

  return {
    metadataBase: new URL(SITE_URL),
    applicationName: PROFILE.handle,
    title: {
      default: SITE_TITLE,
      template: `%s | ${PROFILE.handle}`,
    },
    description: SITE_DESCRIPTION,
    keywords: [
      "ck0xDev",
      "ck0x",
      "Chintan Kukadiya",
      "Studio Plexus",
      "Web Developer",
      "Frontend Developer",
      "Next.js Developer",
      "Web Designer",
      "Video Editor",
      "ML Engineer",
      "Small Language Model",
      "Ollama",
      "Hugging Face",
      "Surat Web Developer",
      "Gujarat Web Developer",
    ],
    authors: [{ name: PROFILE.name, url: SITE_URL }],
    creator: PROFILE.name,
    publisher: PROFILE.name,
    category: "technology",
    referrer: "origin-when-cross-origin",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    appleWebApp: {
      capable: true,
      title: PROFILE.handle,
      statusBarStyle: "default",
    },
    alternates: {
      canonical: "/",
      languages: {
        "en-IN": "/",
        "x-default": "/",
      },
    },
    icons: {
      icon: [
        { url: "/images/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/images/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: {
        url: "/images/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    },
    openGraph: {
      type: "profile",
      locale: "en_IN",
      url: SITE_URL,
      siteName: PROFILE.handle,
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      firstName: PROFILE.givenName,
      lastName: PROFILE.familyName,
      username: PROFILE.handle,
      images: [
        {
          url: "/images/og.jpg",
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: SITE_TITLE,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      creator: PROFILE.twitterHandle,
      images: [
        {
          url: "/images/og.jpg",
          alt: SITE_TITLE,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    ...(hasVerification
      ? {
          verification: {
            ...(googleVerification ? { google: googleVerification } : {}),
            ...(yandexVerification ? { yandex: yandexVerification } : {}),
            ...(bingVerification
              ? { other: { "msvalidate.01": bingVerification } }
              : {}),
          },
        }
      : {}),
  };
}

export function buildStructuredData() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const profilePageId = `${SITE_URL}/#profilepage`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "en-IN",
        dateModified: SITE_UPDATED_AT,
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: PROFILE.handle,
        alternateName: PROFILE.name,
        description: SITE_DESCRIPTION,
        inLanguage: "en-IN",
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: PROFILE.name,
        givenName: PROFILE.givenName,
        familyName: PROFILE.familyName,
        alternateName: [PROFILE.handle, "ck0x", PROFILE.monogram],
        url: SITE_URL,
        image: `${SITE_URL}/images/hero.png`,
        email: `mailto:${PROFILE.email}`,
        jobTitle: PROFILE.role,
        hasOccupation: ROLES.map((role) => ({
          "@type": "Occupation",
          name: role,
          occupationLocation: {
            "@type": "City",
            name: PROFILE.city,
          },
        })),
        description:
          "Web developer, designer, and video editor based in Surat, Gujarat, India. Building clean web applications, Studio Plexus, and small language models from scratch that run on CPU.",
        homeLocation: {
          "@type": "Place",
          name: PROFILE.locationFull,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: PROFILE.city,
          addressRegion: PROFILE.region,
          addressCountry: PROFILE.countryCode,
        },
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "Veer Narmad South Gujarat University (VNSGU)",
          },
          {
            "@type": "EducationalOrganization",
            name: "Harikrushna Vidhyalaya, Surat",
          },
        ],
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: "Bachelor of Computer Applications (BCA)",
          recognizedBy: {
            "@type": "CollegeOrUniversity",
            name: "Veer Narmad South Gujarat University (VNSGU)",
          },
        },
        worksFor: [
          {
            "@type": "Organization",
            name: "Studio X",
          },
          {
            "@type": "Organization",
            name: "Studio Plexus",
            url: PROFILE.studioUrl,
          },
        ],
        founder: {
          "@type": "Organization",
          name: "Studio Plexus",
          url: PROFILE.studioUrl,
        },
        knowsAbout: [
          "Web Development",
          "Frontend Development",
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Web Design",
          "UI/UX Design",
          "Video Editing",
          "Wedding Video Editing",
          "Machine Learning",
          "Small Language Models",
          "Large Language Models",
          "CPU Inference",
          "Ollama",
          "Hugging Face",
        ],
        sameAs: PROFILE.socials.map((s) => s.href),
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#work`,
        name: "Selected Web Projects",
        numberOfItems: WORK_ITEMS.length,
        itemListElement: WORK_ITEMS.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "CreativeWork",
            name: item.title,
            url: item.url,
            image: `${SITE_URL}${item.image}`,
            description: item.description,
            creator: { "@id": personId },
          },
        })),
      },
    ],
  };
}
