import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET ALL BLOGS
export async function GET() {
  try {
    const blogs = await prisma.blog.findMany({
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: blogs,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch blogs.",
      },
      { status: 500 }
    );
  }
}

// CREATE BLOG
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (
      !body.title ||
      !body.slug ||
      !body.content ||
      !body.authorId
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Title, slug, content and authorId are required.",
        },
        { status: 400 }
      );
    }

    // Check Author Exists
    const author = await prisma.user.findUnique({
      where: {
        id: Number(body.authorId),
      },
    });

    if (!author) {
      return NextResponse.json(
        {
          success: false,
          message: "Author not found.",
        },
        { status: 404 }
      );
    }

    const blog = await prisma.blog.create({
      data: {
        title: body.title.trim(),
        slug: body.slug.trim(),
        content: body.content.trim(),
        image: body.image?.trim(),
        isPublished: body.isPublished ?? false,
        authorId: Number(body.authorId),
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Blog created successfully.",
        data: blog,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create blog.",
      },
      { status: 500 }
    );
  }
}