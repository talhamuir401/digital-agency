import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET ALL TESTIMONIALS
export async function GET() {
  try {
    const testimonials = await prisma.testimonial.findMany();

    return NextResponse.json({
      success: true,
      data: testimonials,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch testimonials.",
      },
      { status: 500 }
    );
  }
}

// CREATE TESTIMONIAL
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.clientName || !body.review || body.rating === undefined) {
      return NextResponse.json(
        {
          success: false,
          message: "Client name, review and rating are required.",
        },
        { status: 400 }
      );
    }

    // Rating validation
    if (body.rating < 1 || body.rating > 5) {
      return NextResponse.json(
        {
          success: false,
          message: "Rating must be between 1 and 5.",
        },
        { status: 400 }
      );
    }

    const testimonial = await prisma.testimonial.create({
      data: {
        clientName: body.clientName.trim(),
        company: body.company?.trim(),
        designation: body.designation?.trim(),
        review: body.review.trim(),
        rating: Number(body.rating),
        image: body.image?.trim(),
        isFeatured: body.isFeatured ?? false,
        isActive: body.isActive ?? true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Testimonial created successfully.",
        data: testimonial,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create testimonial.",
      },
      { status: 500 }
    );
  }
}