import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET ALL PROJECTS
export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      include: {
        service: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: projects,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch projects",
      },
      { status: 500 }
    );
  }
}

// CREATE PROJECT
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Required fields validation
    if (
      !body.title ||
      !body.slug ||
      !body.description ||
      !body.technologies ||
      !body.serviceId
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Title, slug, description, technologies and serviceId are required.",
        },
        { status: 400 }
      );
    }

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

    const project = await prisma.project.create({
      data: {
        title: body.title.trim(),
        slug: body.slug.trim(),
        description: body.description.trim(),
        clientName: body.clientName?.trim(),
        projectUrl: body.projectUrl?.trim(),
        githubUrl: body.githubUrl?.trim(),
        image: body.image?.trim(),
        technologies: body.technologies.trim(),
        status: body.status,
        isFeatured: body.isFeatured,
        serviceId: Number(body.serviceId),
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Project created successfully.",
        data: project,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create project.",
      },
      { status: 500 }
    );
  }
}