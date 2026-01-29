import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "50");
    const status = searchParams.get("status");

    let initiatives;

    if (status) {
      initiatives = await sql`
        SELECT i.*, u.name as creator_name, u.avatar_url as creator_avatar
        FROM initiatives i
        LEFT JOIN users u ON i.created_by = u.id
        WHERE i.status = ${status}
        ORDER BY i.created_at DESC
        LIMIT ${limit}
      `;
    } else {
      initiatives = await sql`
        SELECT i.*, u.name as creator_name, u.avatar_url as creator_avatar
        FROM initiatives i
        LEFT JOIN users u ON i.created_by = u.id
        ORDER BY i.created_at DESC
        LIMIT ${limit}
      `;
    }

    return NextResponse.json({ initiatives });
  } catch (error) {
    console.error("Error fetching initiatives:", error);
    return NextResponse.json(
      { error: "Error al obtener iniciativas" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const body = await request.json();
    const {
      title,
      description,
      category,
      latitude,
      longitude,
      address,
      contactEmail,
      contactPhone,
    } = body;

    if (!title || !description || !category) {
      return NextResponse.json(
        { error: "Título, descripción y categoría son requeridos" },
        { status: 400 }
      );
    }

    const result = await sql`
      INSERT INTO initiatives (created_by, title, description, category, latitude, longitude, address, contact_email, contact_phone)
      VALUES (${user.id}, ${title}, ${description}, ${category}, ${latitude || null}, ${longitude || null}, ${address || null}, ${contactEmail || null}, ${contactPhone || null})
      RETURNING *
    `;

    return NextResponse.json({
      initiative: result[0],
      message: "Iniciativa creada exitosamente",
    });
  } catch (error) {
    console.error("Error creating initiative:", error);
    return NextResponse.json(
      { error: "Error al crear iniciativa" },
      { status: 500 }
    );
  }
}
