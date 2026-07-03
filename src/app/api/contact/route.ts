import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const contacts = await prisma.contact.findMany();

    return NextResponse.json({
      success: true,
      data: contacts,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json({
      success: false,
      message: "Database connection failed",
    });
  }
}

// POST - Create a new contact
export async function POST(request: NextRequest) {
  try {
    // Read JSON sent from the frontend
    const body = await request.json();

    // Insert into MySQL
    const contact = await prisma.contact.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone,
        service: body.service,
        message: body.message,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Contact created successfully",
        data: contact,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create contact",
      },
      { status: 500 }
    );
  }
}