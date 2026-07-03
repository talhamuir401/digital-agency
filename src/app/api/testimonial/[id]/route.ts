import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET TESTIMONIAL BY ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const testimonial = await prisma.testimonial.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!testimonial) {
      return NextResponse.json(
        {
          success: false,
          message: "Testimonial not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: testimonial,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch testimonial.",
      },
      { status: 500 }
    );
  }
}

// UPDATE TESTIMONIAL
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    if (body.rating !== undefined && (body.rating < 1 || body.rating > 5)) {
      return NextResponse.json(
        {
          success: false,
          message: "Rating must be between 1 and 5.",
        },
        { status: 400 }
      );
    }

    const testimonial = await prisma.testimonial.update({
      where: {
        id: Number(id),
      },
      data: {
        clientName: body.clientName,
        company: body.company,
        designation: body.designation,
        review: body.review,
        rating: body.rating,
        image: body.image,
        isFeatured: body.isFeatured,
        isActive: body.isActive,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Testimonial updated successfully.",
      data: testimonial,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update testimonial.",
      },
      { status: 500 }
    );
  }
}

// DELETE TESTIMONIAL
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.testimonial.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Testimonial deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete testimonial.",
      },
      { status: 500 }
    );
  }
}