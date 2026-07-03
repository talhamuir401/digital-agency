import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET ALL SERVICES
export async function GET() {
  try {
    const services = await prisma.service.findMany({
      include: {
        projects: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: services,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch services.",
      },
      { status: 500 }
    );
  }
}

// CREATE SERVICE
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.title || !body.slug || !body.description) {
      return NextResponse.json(
        {
          success: false,
          message: "Title, slug and description are required.",
        },
        { status: 400 }
      );
    }

    const service = await prisma.service.create({
      data: {
        title: body.title.trim(),
        slug: body.slug.trim(),
        description: body.description.trim(),
        image: body.image?.trim(),
        price: body.price,
        isFeatured: body.isFeatured ?? false,
        isActive: body.isActive ?? true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Service created successfully.",
        data: service,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create service.",
      },
      { status: 500 }
    );
  }
}