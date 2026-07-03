import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET ALL SETTINGS
export async function GET() {
  try {
    const settings = await prisma.setting.findMany();

    return NextResponse.json({
      success: true,
      data: settings,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch settings.",
      },
      { status: 500 }
    );
  }
}

// CREATE SETTING
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (
      !body.siteName ||
      !body.email ||
      !body.phone ||
      !body.address
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Site Name, Email, Phone and Address are required.",
        },
        { status: 400 }
      );
    }

    const setting = await prisma.setting.create({
      data: {
        siteName: body.siteName.trim(),
        logo: body.logo?.trim(),
        favicon: body.favicon?.trim(),
        email: body.email.trim(),
        phone: body.phone.trim(),
        address: body.address.trim(),
        facebook: body.facebook?.trim(),
        instagram: body.instagram?.trim(),
        linkedin: body.linkedin?.trim(),
        youtube: body.youtube?.trim(),
        footerText: body.footerText?.trim(),
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Setting created successfully.",
        data: setting,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create setting.",
      },
      { status: 500 }
    );
  }
}