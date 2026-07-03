import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET ALL FAQS
export async function GET() {
  try {
    const faqs = await prisma.fAQ.findMany({
      orderBy: {
        displayOrder: "asc",
      },
    });

    return NextResponse.json({
      success: true,
      data: faqs,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch FAQs.",
      },
      { status: 500 }
    );
  }
}

// CREATE FAQ
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.question || !body.answer) {
      return NextResponse.json(
        {
          success: false,
          message: "Question and Answer are required.",
        },
        { status: 400 }
      );
    }

    const faq = await prisma.fAQ.create({
      data: {
        question: body.question.trim(),
        answer: body.answer.trim(),
        displayOrder: body.displayOrder ?? 0,
        isActive: body.isActive ?? true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "FAQ created successfully.",
        data: faq,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create FAQ.",
      },
      { status: 500 }
    );
  }
}