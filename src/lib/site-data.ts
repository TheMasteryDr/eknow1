import { prisma } from "./prisma";
import { cache } from "react";

export const DEFAULT_RISK_DISCLAIMER =
  "Forex and leveraged financial instruments involve significant risk and may not be suitable for everyone. Trading education and market analysis provided by EKnowFX are for informational purposes and do not guarantee profits or trading outcomes.";

export const getSiteSettings = cache(async () => {
  try {
    const settings = await prisma.siteSettings.findUnique({ where: { id: "default" } });
    if (settings) return settings;
  } catch {
    // Graceful fallback during build or before initial seed
  }
  return {
    id: "default",
    siteName: "EKnowFX",
    tagline: "Master the Markets. Trade with Professionals.",
    companyDescription:
      "EKnowFX is a structured forex education, trading mentorship and market analysis institution helping traders build technical clarity, risk discipline, and an independent process.",
    primaryPhone: "+2348120476517",
    secondaryPhone: null as string | null,
    whatsappNumber: "2348120476517",
    whatsappDefaultMessage:
      "Hello EKnowFX Admissions, I would like to learn more about your structured forex training and mentorship programmes.",
    contactEmail: "admissions@eknowfx.com",
    telegramUrl: "https://t.me/eknowfx",
    youtubeUrl: "https://www.youtube.com/@eknowfx",
    instagramUrl: null as string | null,
    twitterUrl: null as string | null,
    linkedinUrl: null as string | null,
    announcementEnabled: false,
    announcementText: null as string | null,
    announcementLink: null as string | null,
    showVerifiedStats: false,
    verifiedStatsJson: null as unknown,
    defaultSeoTitle: "EKnowFX — Master the Markets. Trade with Professionals.",
    defaultSeoDescription:
      "Develop the knowledge, discipline and practical trading skills to navigate the financial markets through structured education, expert mentorship and real-time market analysis.",
    riskDisclaimer: DEFAULT_RISK_DISCLAIMER,
    updatedAt: new Date(),
  };
});

export const getPublishedProgrammes = cache(async () => {
  try {
    return await prisma.programme.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
  } catch {
    return [];
  }
});

export const getPublishedStrategies = cache(async () => {
  try {
    return await prisma.tradingStrategy.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
  } catch {
    return [];
  }
});

export const getPublishedAnalyses = cache(async (limit?: number) => {
  try {
    return await prisma.marketAnalysis.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { publishedAt: "desc" },
      take: limit,
    });
  } catch {
    return [];
  }
});

export const getPublishedBlogPosts = cache(async (limit?: number) => {
  try {
    return await prisma.blogPost.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { publishedAt: "desc" },
      take: limit,
    });
  } catch {
    return [];
  }
});

export const getPublishedTeam = cache(async () => {
  try {
    return await prisma.teamMember.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
  } catch {
    return [];
  }
});

export const getPublishedTestimonials = cache(async () => {
  try {
    return await prisma.testimonial.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
  } catch {
    return [];
  }
});

export const getPublishedFaqs = cache(async () => {
  try {
    return await prisma.faq.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
  } catch {
    return [];
  }
});

export const getPublishedBranches = cache(async () => {
  try {
    return await prisma.branch.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
  } catch {
    return [];
  }
});
