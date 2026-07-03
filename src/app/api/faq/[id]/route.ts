import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET FAQ BY ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const faq = await prisma.fAQ.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!faq) {
      return NextResponse.json(
        {
          success: false,
          message: "FAQ not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: faq,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch FAQ.",
      },
      { status: 500 }
    );
  }
}

// UPDATE FAQ
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const faq = await prisma.fAQ.update({
      where: {
        id: Number(id),
      },
      data: {
        question: body.question,
        answer: body.answer,
        displayOrder: body.displayOrder,
        isActive: body.isActive,
      },
    });

    return NextResponse.json({
      success: true,
      message: "FAQ updated successfully.",
      data: faq,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update FAQ.",
      },
      { status: 500 }
    );
  }
}

// DELETE FAQ
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.fAQ.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      success: true,
      message: "FAQ deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete FAQ.",
      },
      { status: 500 }
    );
  }
}