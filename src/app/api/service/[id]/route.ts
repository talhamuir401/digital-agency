import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET SERVICE BY ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const service = await prisma.service.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        projects: true,
      },
    });

    if (!service) {
      return NextResponse.json(
        {
          success: false,
          message: "Service not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: service,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch service.",
      },
      { status: 500 }
    );
  }
}

// UPDATE SERVICE
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const service = await prisma.service.update({
      where: {
        id: Number(id),
      },
      data: {
        title: body.title,
        slug: body.slug,
        description: body.description,
        image: body.image,
        price: body.price,
        isFeatured: body.isFeatured,
        isActive: body.isActive,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Service updated successfully.",
      data: service,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update service.",
      },
      { status: 500 }
    );
  }
}

// DELETE SERVICE
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.service.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Service deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete service.",
      },
      { status: 500 }
    );
  }
}