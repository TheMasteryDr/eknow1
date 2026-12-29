import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import { siteSettingsAdminSchema } from "@/lib/validation";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  const settings = await prisma.siteSettings.findUnique({ where: { id: "default" } });
  return NextResponse.json({ data: settings });
}

export async function PATCH(req: NextRequest) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const body = await req.json();
  const parsed = siteSettingsAdminSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the settings values.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { verifiedStatsJson, ...rest } = parsed.data;

  const updated = await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {
      ...rest,
      ...(verifiedStatsJson !== undefined ? { verifiedStatsJson: verifiedStatsJson ?? undefined } : {}),
    },
    create: {
      id: "default",
      siteName: rest.siteName ?? "EKnowFX",
      tagline: rest.tagline ?? "Master the Markets. Trade with Professionals.",
      companyDescription:
        rest.companyDescription ??
        "EKnowFX is a structured forex education, trading mentorship and market analysis institution.",
      primaryPhone: rest.primaryPhone ?? "+2348120476517",
      whatsappNumber: rest.whatsappNumber ?? "2348120476517",
      contactEmail: rest.contactEmail ?? "admissions@eknowfx.com",
      telegramUrl: rest.telegramUrl ?? "https://t.me/eknowfx",
      riskDisclaimer:
        rest.riskDisclaimer ??
        "Forex and leveraged financial instruments involve significant risk and may not be suitable for everyone.",
    },
  });

  return NextResponse.json({ data: updated });
}
