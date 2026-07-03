import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET ALL TEAM MEMBERS
export async function GET() {
  try {
    const team = await prisma.team.findMany();

    return NextResponse.json({
      success: true,
      data: team,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch team members.",
      },
      { status: 500 }
    );
  }
}

// CREATE TEAM MEMBER
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.name || !body.designation) {
      return NextResponse.json(
        {
          success: false,
          message: "Name and designation are required.",
        },
        { status: 400 }
      );
    }

    const member = await prisma.team.create({
      data: {
        name: body.name.trim(),
        designation: body.designation.trim(),
        bio: body.bio?.trim(),
        email: body.email?.trim(),
        phone: body.phone?.trim(),
        image: body.image?.trim(),
        linkedin: body.linkedin?.trim(),
        github: body.github?.trim(),
        isActive: body.isActive ?? true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Team member created successfully.",
        data: member,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create team member.",
      },
      { status: 500 }
    );
  }
}