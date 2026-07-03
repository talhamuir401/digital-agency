import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET BLOG BY ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const blog = await prisma.blog.findUnique({
      where: {
        id: Number(id),
      },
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

    if (!blog) {
      return NextResponse.json(
        {
          success: false,
          message: "Blog not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: blog,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch blog.",
      },
      { status: 500 }
    );
  }
}

// UPDATE BLOG
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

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

    const blog = await prisma.blog.update({
      where: {
        id: Number(id),
      },
      data: {
        title: body.title,
        slug: body.slug,
        content: body.content,
        image: body.image,
        isPublished: body.isPublished,
        authorId: Number(body.authorId),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Blog updated successfully.",
      data: blog,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update blog.",
      },
      { status: 500 }
    );
  }
}

// DELETE BLOG
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.blog.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Blog deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete blog.",
      },
      { status: 500 }
    );
  }
}