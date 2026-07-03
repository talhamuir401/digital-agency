import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET PROJECT BY ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const project = await prisma.project.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        service: true,
      },
    });

    if (!project) {
      return NextResponse.json(
        {
          success: false,
          message: "Project not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: project,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch project.",
      },
      { status: 500 }
    );
  }
}

// UPDATE PROJECT
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Check if Service exists
    const service = await prisma.service.findUnique({
      where: {
        id: Number(body.serviceId),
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

    const project = await prisma.project.update({
      where: {
        id: Number(id),
      },
      data: {
        title: body.title,
        slug: body.slug,
        description: body.description,
        clientName: body.clientName,
        projectUrl: body.projectUrl,
        githubUrl: body.githubUrl,
        image: body.image,
        technologies: body.technologies,
        status: body.status,
        isFeatured: body.isFeatured,
        serviceId: Number(body.serviceId),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Project updated successfully.",
      data: project,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update project.",
      },
      { status: 500 }
    );
  }
}

// DELETE PROJECT
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.project.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Project deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete project.",
      },
      { status: 500 }
    );
  }
}