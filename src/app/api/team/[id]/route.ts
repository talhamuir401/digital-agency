import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET TEAM MEMBER BY ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const member = await prisma.team.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!member) {
      return NextResponse.json(
        {
          success: false,
          message: "Team member not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: member,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch team member.",
      },
      { status: 500 }
    );
  }
}

// UPDATE TEAM MEMBER
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const member = await prisma.team.update({
      where: {
        id: Number(id),
      },
      data: {
        name: body.name,
        designation: body.designation,
        bio: body.bio,
        email: body.email,
        phone: body.phone,
        image: body.image,
        linkedin: body.linkedin,
        github: body.github,
        isActive: body.isActive,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Team member updated successfully.",
      data: member,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update team member.",
      },
      { status: 500 }
    );
  }
}

// DELETE TEAM MEMBER
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.team.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Team member deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete team member.",
      },
      { status: 500 }
    );
  }
}