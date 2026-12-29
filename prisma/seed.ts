import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding EKnowFX PostgreSQL database...");

  // 1. Admin User
  const adminEmail = process.env.ADMIN_SEED_EMAIL || "admin@eknowfx.com";
  const adminPassword = process.env.ADMIN_SEED_PASSWORD || "ChangeMe!EKnowFX2026";
  const adminName = process.env.ADMIN_SEED_NAME || "EKnowFX Administrator";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: { name: adminName },
    create: {
      email: adminEmail,
      name: adminName,
      passwordHash,
      role: "SUPER_ADMIN",
      active: true,
    },
  });

  // 2. Site Settings (Verified Instagram @e_knowfx, Telegram, YouTube, WhatsApp)
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {
      instagramUrl: "https://www.instagram.com/e_knowfx/",
      youtubeUrl: "https://www.youtube.com/@eknowfx",
      companyDescription:
        "Structured forex education, practical mentorship, and live chart analysis for beginners and developing traders.",
    },
    create: {
      id: "default",
      siteName: "EKnowFX",
      tagline: "Master the Markets. Trade with Professionals.",
      companyDescription:
        "Structured forex education, practical mentorship, and live chart analysis for beginners and developing traders.",
      primaryPhone: "+2348120476517",
      secondaryPhone: null,
      whatsappNumber: "2348120476517",
      whatsappDefaultMessage:
        "Hello EKnowFX Admissions, I would like to learn more about your forex training programmes and mentorship options.",
      contactEmail: "admissions@eknowfx.com",
      telegramUrl: "https://t.me/eknowfx",
      youtubeUrl: "https://www.youtube.com/@eknowfx",
      instagramUrl: "https://www.instagram.com/e_knowfx/",
      twitterUrl: null,
      linkedinUrl: null,
      announcementEnabled: false,
      announcementText: "Admissions consultations are now open for upcoming online and mentorship cohorts.",
      announcementLink: "/enroll",
      showVerifiedStats: false,
      verifiedStatsJson: [
        { label: "Traders Trained", value: "Pending Verification", note: "Confirm exact figure before enabling." },
        { label: "Core Frameworks", value: "4", note: "Zoning, SMC, Trend Analysis, Price Action" },
      ],
      defaultSeoTitle: "EKnowFX — Master the Markets. Trade with Professionals.",
      defaultSeoDescription:
        "Structured forex education, practical mentorship, and live trading guidance on Major FX and Gold (XAUUSD).",
      riskDisclaimer:
        "Forex and leveraged financial instruments involve significant risk and may not be suitable for everyone. Trading education provided by EKnowFX is for informational purposes and does not guarantee profits or trading outcomes.",
    },
  });

  // 3. Remove legacy retired programme slugs & upsert the 3 core programmes
  await prisma.programme.deleteMany({
    where: {
      slug: {
        in: ["forex-foundations", "advanced-trading-mentorship", "smart-money-concepts"],
      },
    },
  });

  const programmes = [
    {
      slug: "complete-forex-training",
      title: "Complete Forex Training",
      tagline: "One complete curriculum—from market basics to institutional execution.",
      shortDescription:
        "Learn everything in one structured track: forex fundamentals, Zoning Strategy, Smart Money Concepts, Trend Analysis, Price Action, risk management, and trading psychology.",
      fullDescription:
        "Complete Forex Training brings our entire educational syllabus into one cohesive pathway—eliminating the need to piece together separate beginner and advanced courses.\n\nYou start with market mechanics and charting fundamentals, progress directly into our four core trading frameworks (The Zoning Strategy, Smart Money Concepts, Trend Analysis, and Clean Price Action), and finish with strict position sizing, demo-account drills, and disciplined execution psychology.",
      experienceLevel: "Beginner to Advanced",
      trainingFormat: "Online & Physical Cohorts",
      duration: null,
      priceDisplay: null,
      enrollmentStatus: "OPEN",
      imageUrl: "/images/uploads/cohort-group.jpg",
      learningOutcomes: [
        "Master market mechanics, sessions, charting, and broker specifications",
        "Apply Zoning, Smart Money Concepts (SMC), Trend Analysis & Price Action",
        "Size trades accurately on Major FX & Gold (XAUUSD) with strict risk caps",
        "Build a repeatable, independent trading plan and trade journal",
      ],
      curriculumModules: [
        {
          title: "Phase 1: Market Foundations & Chart Mechanics",
          summary: "Core market structure, pairs, pips, spreads, and clean TradingView/MT5 setup.",
          topics: ["Currency pairs & Gold (XAUUSD)", "Sessions & volatility windows", "Candlesticks & multi-timeframe flow"],
        },
        {
          title: "Phase 2: EKnowFX Trading Frameworks",
          summary: "All four proprietary technical pillars taught step by step.",
          topics: ["The Zoning Strategy", "Smart Money Concepts (Liquidity, FVG, Order Blocks)", "Trend Analysis & Clean Price Action"],
        },
        {
          title: "Phase 3: Risk Control, Psychology & Execution",
          summary: "Capital preservation, position sizing math, and real-chart execution drills.",
          topics: ["Fixed-percentage position sizing", "Drawdown & psychology discipline", "Demo-to-live readiness & journaling"],
        },
      ],
      featured: true,
      sortOrder: 1,
      status: "PUBLISHED" as const,
      verificationStatus: "PROPOSED_DRAFT" as const,
      verificationNote: "All-in-one core training programme. Confirm duration, cohort calendar, and tuition in Admin.",
    },
    {
      slug: "live-trading-market-analysis",
      title: "Live Trading & Market Analysis",
      tagline: "Real-time chart markups, session reviews, and live mentor walkthroughs.",
      shortDescription:
        "Watch how EKnowFX mentors map Major FX and Gold (XAUUSD) live—applying structure, patience, and invalidation rules in real market conditions.",
      fullDescription:
        "Bridging textbook theory and live market movement requires real-time observation. Live Trading & Market Analysis brings traders together for weekly top-down markups, live session walkthroughs, and collaborative Q&A chart critiques.\n\nYou observe how mentors mark higher-timeframe zones, assess high-impact news risk, wait patiently for confirmation, and manage positions responsibly.",
      experienceLevel: "All Levels",
      trainingFormat: "Live Interactive Sessions",
      duration: null,
      priceDisplay: null,
      enrollmentStatus: "OPEN",
      imageUrl: "/images/uploads/live-trading.jpg",
      learningOutcomes: [
        "Weekly top-down chart markups on XAUUSD & major currency pairs",
        "Live execution walkthroughs during active market sessions",
        "Real-time trade management & invalidation discipline",
        "Interactive Q&A and member chart feedback",
      ],
      curriculumModules: [
        {
          title: "Weekly Outlook Preparation",
          summary: "Mapping higher-timeframe zones and macro risk windows each week.",
          topics: ["Higher-timeframe bias", "Economic calendar risk", "Key FX & Gold zones"],
        },
        {
          title: "Live Session Execution & Review",
          summary: "Tracking live price reaction and auditing completed setups.",
          topics: ["Live structural updates", "Risk & partial management", "Community chart Q&A"],
        },
      ],
      featured: true,
      sortOrder: 2,
      status: "PUBLISHED" as const,
      verificationStatus: "PROPOSED_DRAFT" as const,
      verificationNote: "Confirm recurring session schedule and access terms in Admin.",
    },
    {
      slug: "one-on-one-mentorship",
      title: "Personalised One-on-One Mentorship",
      tagline: "Private coaching tailored to your schedule, skill level, and trade journal.",
      shortDescription:
        "Direct private sessions with an EKnowFX mentor to fix execution leaks, build your personal trading plan, and accelerate your progress.",
      fullDescription:
        "Built for busy professionals and serious traders who want dedicated individual attention. Personalised One-on-One Mentorship adapts the EKnowFX curriculum to your exact starting level, preferred sessions, and learning pace.\n\nSessions focus on diagnosing recurring mistakes in your trade history, sharpening chart execution, and holding you accountable to clear risk standards.",
      experienceLevel: "Tailored to You",
      trainingFormat: "Private 1-on-1 (Online / Physical)",
      duration: null,
      priceDisplay: null,
      enrollmentStatus: "BY_APPLICATION",
      imageUrl: "/images/uploads/founder-suit-card.jpg",
      learningOutcomes: [
        "Customised syllabus matched to your schedule and experience",
        "Line-by-line review of your past trades and journal",
        "Personalised trading playbook and daily risk rules",
        "Direct mentor feedback and milestone accountability",
      ],
      curriculumModules: [
        {
          title: "Stage 1: Diagnostic Audit",
          summary: "Reviewing your current trading habits, strengths, and bottlenecks.",
          topics: ["Skill & psychology baseline", "Instrument & session fit", "Personalised roadmap"],
        },
        {
          title: "Stage 2: Focused Framework Coaching",
          summary: "Private hands-on chart drills on your core strategy.",
          topics: ["Live markup practice", "Entry & invalidation refinement", "Position sizing discipline"],
        },
        {
          title: "Stage 3: Independent Execution Audits",
          summary: "Supervised execution reviews toward full trading autonomy.",
          topics: ["Journal audits", "Drawdown control", "Long-term consistency review"],
        },
      ],
      featured: true,
      sortOrder: 3,
      status: "PUBLISHED" as const,
      verificationStatus: "PROPOSED_DRAFT" as const,
      verificationNote: "Application-based private mentorship. Confirm availability and fees in Admin.",
    },
  ];

  for (const prog of programmes) {
    await prisma.programme.upsert({
      where: { slug: prog.slug },
      update: {
        title: prog.title,
        tagline: prog.tagline,
        shortDescription: prog.shortDescription,
        fullDescription: prog.fullDescription,
        experienceLevel: prog.experienceLevel,
        trainingFormat: prog.trainingFormat,
        enrollmentStatus: prog.enrollmentStatus,
        imageUrl: prog.imageUrl,
        learningOutcomes: prog.learningOutcomes,
        curriculumModules: prog.curriculumModules,
        featured: prog.featured,
        sortOrder: prog.sortOrder,
        status: prog.status,
      },
      create: prog,
    });
  }

  // 4. Trading Strategies (Concise descriptions)
  const strategies = [
    {
      slug: "the-zoning-strategy",
      name: "The Zoning Strategy",
      subtitle: "Higher-timeframe supply, demand, and structural reaction zones.",
      diagramKey: "zoning",
      shortDescription:
        "Maps clean Daily and H4 reaction zones to filter out mid-range noise and wait for high-confluence price reactions.",
      overview:
        "Instead of cluttered single lines, The Zoning Strategy maps objective Supply and Demand zones on higher timeframes—keeping you patient until price reaches genuine areas of institutional reaction.",
      corePrinciples: [
        "Map zones on Daily and H4 charts first",
        "Avoid chasing entries in mid-range noise",
        "Wait for clear structural confirmation inside the zone",
        "Anchor stop-losses outside zone invalidation boundaries",
      ],
      marketConditions: "Trending pullbacks and structured ranges across EURUSD, GBPUSD, and XAUUSD.",
      riskFramework:
        "Position sizing is calculated strictly from entry to zone invalidation so risk stays capped on every trade.",
      keyTimeframes: ["Daily", "H4", "H1 / M15"],
      sortOrder: 1,
      status: "PUBLISHED" as const,
      verificationStatus: "VERIFIED" as const,
    },
    {
      slug: "smart-money-concepts",
      name: "Smart Money Concepts",
      subtitle: "Liquidity sweeps, order blocks, and fair value gaps.",
      diagramKey: "smc",
      shortDescription:
        "Reads institutional liquidity pools, structural shifts (BOS/CHoCH), and price imbalances cleanly without hype.",
      overview:
        "Smart Money Concepts clarifies why stop clusters get swept before directional moves—combining Market Structure Shifts, Order Blocks, Fair Value Gaps, and Premium/Discount pricing.",
      corePrinciples: [
        "Confirm directional bias via clean Breaks of Structure (BOS)",
        "Spot resting liquidity above equal highs and below equal lows",
        "Prioritise Discount buys and Premium sells",
        "Require liquidity sweep plus structural confirmation",
      ],
      marketConditions: "London and New York sessions on Major FX pairs and Spot Gold (XAUUSD).",
      riskFramework:
        "Every order block is probabilistic—paired strictly with hard stop-losses and fixed-percentage risk.",
      keyTimeframes: ["Daily / H4", "H1", "M15 / M5"],
      sortOrder: 2,
      status: "PUBLISHED" as const,
      verificationStatus: "VERIFIED" as const,
    },
    {
      slug: "trend-analysis",
      name: "Trend Analysis",
      subtitle: "Multi-timeframe directional bias, trendlines, and channels.",
      diagramKey: "trend",
      shortDescription:
        "Aligns entries with dominant higher-timeframe momentum using clean swing structure and disciplined pullback timing.",
      overview:
        "EKnowFX Trend Analysis keeps you trading with dominant flow—distinguishing impulsive expansion legs from corrective pullbacks across Weekly, Daily, and H4 charts.",
      corePrinciples: [
        "Track clean Higher Highs/Lows or Lower Highs/Lows",
        "Use trendlines and channels as structural context",
        "Time continuations on orderly corrective pullbacks",
        "Spot consolidation and exhaustion early",
      ],
      marketConditions: "Directional cycles on USDJPY, EURUSD, and trending Gold phases.",
      riskFramework:
        "Stops sit behind protected swing structure with conservative sizing on extended moves.",
      keyTimeframes: ["Weekly / Daily", "H4", "H1"],
      sortOrder: 3,
      status: "PUBLISHED" as const,
      verificationStatus: "VERIFIED" as const,
    },
    {
      slug: "price-action",
      name: "Price Action",
      subtitle: "Naked charts, breakouts, retests, and candlestick confirmation.",
      diagramKey: "price-action",
      shortDescription:
        "Reads raw price directly—focusing on key level flips, clean breakout-and-retest geometry, and candle closes.",
      overview:
        "Strip away lagging indicators and read market intent directly through decisive candle body closes, support-resistance flips, and disciplined retest entries.",
      corePrinciples: [
        "Trade clean, uncluttered charts",
        "Confirm breakouts with full candle closes, not wicks",
        "Wait for structured retests instead of chasing spikes",
        "Read candlesticks strictly at higher-timeframe key levels",
      ],
      marketConditions: "Adaptable across liquid FX majors, crosses, and Spot Gold.",
      riskFramework:
        "Every setup requires structural stop placement, spread awareness, and predefined risk limits.",
      keyTimeframes: ["Daily", "H4 / H1", "M30 / M15"],
      sortOrder: 4,
      status: "PUBLISHED" as const,
      verificationStatus: "VERIFIED" as const,
    },
  ];

  for (const s of strategies) {
    await prisma.tradingStrategy.upsert({
      where: { slug: s.slug },
      update: {
        shortDescription: s.shortDescription,
        overview: s.overview,
        corePrinciples: s.corePrinciples,
        keyTimeframes: s.keyTimeframes,
      },
      create: s,
    });
  }

  // 5. Team Members (Remove Moses Oladoye & Hussain Omotolani, add Joy-Annabel Iriobevbudu)
  await prisma.teamMember.deleteMany({
    where: { slug: { in: ["moses-oladoye", "hussain-omotolani", "hussein-omotola"] } },
  });

  const team = [
    {
      slug: "tomi-odunlami",
      name: "Tomi Odunlami",
      role: "CEO & Founder",
      branch: "Leadership & Mentorship",
      imageUrl: "/images/uploads/founder-avatar.jpg",
      shortBio:
        "Founder of EKnowFX, forex trader, and mentor focused on structured chart analysis and disciplined risk management.",
      fullBio:
        "Samuel Oluwatomi Odunlami (Tomi Odunlami) is the CEO & Founder of EKnowFX. He leads mentorship and market education focused on currency pairs, Spot Gold (XAUUSD), and strict risk discipline.",
      expertise: ["Market Structure", "Risk Management", "XAUUSD & Major FX"],
      featured: true,
      sortOrder: 1,
      status: "PUBLISHED" as const,
      verificationStatus: "VERIFIED" as const,
      verificationNote: "Founder identity and portrait verified from official @e_knowfx Instagram.",
    },
    {
      slug: "mary-jacobs",
      name: "Mary Jacobs",
      role: "Manager, Ibadan Branch",
      branch: "Ibadan Operations",
      imageUrl: null,
      shortBio:
        "Historically listed as Ibadan Branch Manager overseeing student onboarding and training centre operations.",
      fullBio:
        "Listed in EKnowFX historical leadership records as Manager for the Ibadan branch, supporting student coordination and training operations. Portrait and current bio editable in Admin.",
      expertise: ["Branch Operations", "Student Onboarding"],
      featured: true,
      sortOrder: 2,
      status: "PUBLISHED" as const,
      verificationStatus: "PENDING_CONFIRMATION" as const,
      verificationNote: "Historical role from previous website. Upload verified portrait and confirm bio in Admin.",
    },
    {
      slug: "genesis-kareem",
      name: "Genesis Kareem",
      role: "Head of Training & Analysis",
      branch: "Curriculum & Research",
      imageUrl: null,
      shortBio:
        "Historically listed as Head of Training & Analysis, supporting curriculum delivery and technical frameworks.",
      fullBio:
        "Listed in EKnowFX historical leadership records as Head of Training & Analysis, supporting structured curriculum delivery and analytical training. Portrait and current bio editable in Admin.",
      expertise: ["Curriculum", "Technical Analysis"],
      featured: true,
      sortOrder: 3,
      status: "PUBLISHED" as const,
      verificationStatus: "PENDING_CONFIRMATION" as const,
      verificationNote: "Historical role from previous website. Upload verified portrait and confirm bio in Admin.",
    },
    {
      slug: "joy-annabel-iriobevbudu",
      name: "Joy-Annabel Iriobevbudu",
      role: "Customer Representative",
      branch: "Client Support & Admissions",
      imageUrl: null,
      shortBio:
        "EKnowFX Customer Representative assisting prospective and enrolled students with inquiries, onboarding, and support.",
      fullBio:
        "Joy-Annabel Iriobevbudu serves as a Customer Representative on the EKnowFX team, supporting prospective students, enrollment guidance, and client communications. Portrait and expanded biography can be updated in the Admin Dashboard.",
      expertise: ["Student Support", "Client Relations"],
      featured: true,
      sortOrder: 4,
      status: "PUBLISHED" as const,
      verificationStatus: "VERIFIED" as const,
      verificationNote: "Updated per management roster.",
    },
  ];

  for (const member of team) {
    await prisma.teamMember.upsert({
      where: { slug: member.slug },
      update: {
        imageUrl: member.imageUrl,
        shortBio: member.shortBio,
        fullBio: member.fullBio,
        expertise: member.expertise,
        verificationStatus: member.verificationStatus,
      },
      create: member,
    });
  }

  // 6. Keep FAQ wording aligned with the 3 streamlined programmes
  await prisma.faq.updateMany({
    where: { question: { contains: "beginner" } },
    data: {
      answer:
        "Yes. Our Complete Forex Training starts from market fundamentals and progresses step by step through all four EKnowFX frameworks, risk management, and demo execution.",
    },
  });
  await prisma.faq.updateMany({
    where: { question: { contains: "previous trading experience" } },
    data: {
      answer:
        "No prior experience is needed for Complete Forex Training. Experienced traders can also join Live Trading & Market Analysis or Personalised One-on-One Mentorship.",
    },
  });
  await prisma.faq.updateMany({
    where: { question: { contains: "certification" } },
    data: {
      answer:
        "Yes, graduates of eligible cohorts receive an EKnowFX Certificate of Completion. Confirm specific cohort certification details with admissions.",
    },
  });
  const faqCount = await prisma.faq.count();
  if (faqCount === 0) {
    await prisma.faq.createMany({
      data: [
        {
          question: "What is EKnowFX?",
          answer:
            "EKnowFX is a structured forex education and mentorship institution teaching objective chart analysis, strict risk management, and disciplined trading across Major FX pairs and Spot Gold (XAUUSD).",
          category: "General",
          sortOrder: 1,
          status: "PUBLISHED",
        },
        {
          question: "Can I join as a complete beginner?",
          answer:
            "Yes. Our Complete Forex Training starts from market fundamentals and progresses step-by-step through all four EKnowFX frameworks and risk control.",
          category: "Admissions",
          sortOrder: 2,
          status: "PUBLISHED",
        },
        {
          question: "Do you offer physical and online training?",
          answer:
            "Yes. We run live online cohorts accessible worldwide and schedule physical sessions by intake. Contact our admissions team via WhatsApp or the Enrollment form for current cohort venues.",
          category: "Training Format",
          sortOrder: 3,
          status: "PUBLISHED",
        },
        {
          question: "Do you offer personalised mentorship?",
          answer:
            "Yes. Our Personalised One-on-One Mentorship provides private coaching tailored to your schedule, experience level, and trade journal.",
          category: "Mentorship",
          sortOrder: 4,
          status: "PUBLISHED",
        },
        {
          question: "What trading strategies will I learn?",
          answer:
            "Inside Complete Forex Training, you learn The Zoning Strategy, Smart Money Concepts (SMC), Trend Analysis, and Clean Price Action—anchored by disciplined risk management.",
          category: "Curriculum",
          sortOrder: 5,
          status: "PUBLISHED",
        },
        {
          question: "Do you provide certification?",
          answer:
            "Yes, graduates of eligible training cohorts receive an EKnowFX Certificate of Completion. Confirm specific cohort certification details with admissions.",
          category: "Admissions",
          sortOrder: 6,
          status: "PUBLISHED",
        },
        {
          question: "How do I enroll?",
          answer:
            "Submit the Enrollment form on this website or message us on WhatsApp (+2348120476517). Our team will share upcoming cohort dates, tuition, and onboarding steps.",
          category: "Admissions",
          sortOrder: 7,
          status: "PUBLISHED",
        },
        {
          question: "Is forex trading risky?",
          answer:
            "Yes. Leveraged forex and gold trading carries substantial risk of loss and is not suitable for everyone. EKnowFX provides education only and never guarantees profits.",
          category: "Compliance & Risk",
          sortOrder: 8,
          status: "PUBLISHED",
        },
      ],
    });
  }

  // 7. Register uploaded official EKnowFX photos in MediaAsset library
  const mediaAssets = [
    {
      title: "EKnowFX Official Logo Mark",
      url: "/images/eknowfx-official-mark.jpg",
      altText: "Official E-KNOW FX logo mark",
      category: "brand",
      mimeType: "image/jpeg",
      notes: "Official E-KNOW FX logo mark (#3A4392).",
    },
    {
      title: "EKnowFX Training Cohort Group",
      url: "/images/uploads/cohort-group.jpg",
      altText: "EKnowFX Founder Tomi Odunlami with students from a forex training cohort",
      category: "academy",
      mimeType: "image/jpeg",
      notes: "Uploaded by management (img folder).",
    },
    {
      title: "EKnowFX Live Trading & Market Analysis",
      url: "/images/uploads/live-trading.jpg",
      altText: "Live trading and market analysis visual at EKnowFX",
      category: "academy",
      mimeType: "image/jpeg",
      notes: "Uploaded by management (img/images.jfif).",
    },
    {
      title: "EKnowFX Leadership & Mentors",
      url: "/images/uploads/leadership-trio.jpg",
      altText: "EKnowFX Founder and senior mentors at Benin Finance Summit",
      category: "team",
      mimeType: "image/jpeg",
      notes: "Uploaded by management (img folder).",
    },
    {
      title: "Tomi Odunlami — Executive Portrait",
      url: "/images/uploads/founder-suit-card.jpg",
      altText: "Tomi Odunlami, CEO and Founder of EKnowFX",
      category: "team",
      mimeType: "image/jpeg",
      notes: "Uploaded by management (img folder).",
    },
    {
      title: "Tomi Odunlami — Square Avatar",
      url: "/images/uploads/founder-avatar.jpg",
      altText: "Portrait of Tomi Odunlami, CEO and Founder of EKnowFX",
      category: "team",
      mimeType: "image/jpeg",
      notes: "Cropped square avatar from uploaded executive portrait.",
    },
    {
      title: "EKnowFX Full Team — Benin Finance Summit",
      url: "/images/uploads/full-team.jpg",
      altText: "Full EKnowFX leadership and operations team",
      category: "team",
      mimeType: "image/jpeg",
      notes: "Uploaded by management (img folder).",
    },
    {
      title: "EKnowFX Graduate Certification 1",
      url: "/images/uploads/cert-graduate-1.jpg",
      altText: "EKnowFX graduate receiving Certificate of Completion",
      category: "academy",
      mimeType: "image/jpeg",
      notes: "Uploaded by management (img folder).",
    },
    {
      title: "EKnowFX Graduate Certification 2",
      url: "/images/uploads/cert-mentor-student.jpg",
      altText: "Mentor presenting Certificate of Completion at EKnowFX",
      category: "academy",
      mimeType: "image/jpeg",
      notes: "Uploaded by management (img folder).",
    },
    {
      title: "EKnowFX Graduate Certification 3",
      url: "/images/uploads/cert-graduate-2.jpg",
      altText: "Tomi Odunlami presenting Certificate of Completion to graduate",
      category: "academy",
      mimeType: "image/jpeg",
      notes: "Uploaded by management (img folder).",
    },
  ];

  for (const asset of mediaAssets) {
    const exists = await prisma.mediaAsset.findFirst({ where: { url: asset.url } });
    if (!exists) {
      await prisma.mediaAsset.create({ data: asset });
    }
  }

  console.log("EKnowFX database seed complete.");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
