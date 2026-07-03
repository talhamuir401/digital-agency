import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET SETTING BY ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const setting = await prisma.setting.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!setting) {
      return NextResponse.json(
        {
          success: false,
          message: "Setting not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: setting,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch setting.",
      },
      { status: 500 }
    );
  }
}

// UPDATE SETTING
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const setting = await prisma.setting.update({
      where: {
        id: Number(id),
      },
      data: {
        siteName: body.siteName,
        logo: body.logo,
        favicon: body.favicon,
        email: body.email,
        phone: body.phone,
        address: body.address,
        facebook: body.facebook,
        instagram: body.instagram,
        linkedin: body.linkedin,
        youtube: body.youtube,
        footerText: body.footerText,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Setting updated successfully.",
      data: setting,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update setting.",
      },
      { status: 500 }
    );
  }
}

// DELETE SETTING
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.setting.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Setting deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete setting.",
      },
      { status: 500 }
    );
  }
}