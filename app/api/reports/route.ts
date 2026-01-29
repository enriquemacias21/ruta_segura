import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "100");
    const status = searchParams.get("status");
    const type = searchParams.get("type");

    let query = sql`
      SELECT r.*, u.name as user_name, u.avatar_url as user_avatar
      FROM reports r
      LEFT JOIN users u ON r.user_id = u.id
      WHERE 1=1
    `;

    if (status) {
      query = sql`
        SELECT r.*, u.name as user_name, u.avatar_url as user_avatar
        FROM reports r
        LEFT JOIN users u ON r.user_id = u.id
        WHERE r.status = ${status}
        ORDER BY r.created_at DESC
        LIMIT ${limit}
      `;
    } else if (type) {
      query = sql`
        SELECT r.*, u.name as user_name, u.avatar_url as user_avatar
        FROM reports r
        LEFT JOIN users u ON r.user_id = u.id
        WHERE r.type = ${type}
        ORDER BY r.created_at DESC
        LIMIT ${limit}
      `;
    } else {
      query = sql`
        SELECT r.*, u.name as user_name, u.avatar_url as user_avatar
        FROM reports r
        LEFT JOIN users u ON r.user_id = u.id
        ORDER BY r.created_at DESC
        LIMIT ${limit}
      `;
    }

    const reports = await query;

    return NextResponse.json({ reports });
  } catch (error) {
    console.error("Error fetching reports:", error);
    return NextResponse.json(
      { error: "Error al obtener reportes" },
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
      type,
      title,
      description,
      latitude,
      longitude,
      address,
      dangerLevel,
      emotionalState,
    } = body;

    if (!type || !title || !latitude || !longitude) {
      return NextResponse.json(
        { error: "Tipo, título y ubicación son requeridos" },
        { status: 400 }
      );
    }

    const result = await sql`
      INSERT INTO reports (user_id, type, title, description, latitude, longitude, address, danger_level, emotional_state)
      VALUES (${user.id}, ${type}, ${title}, ${description || null}, ${latitude}, ${longitude}, ${address || null}, ${dangerLevel || 1}, ${emotionalState || null})
      RETURNING *
    `;

    return NextResponse.json({
      report: result[0],
      message: "Reporte creado exitosamente",
    });
  } catch (error) {
    console.error("Error creating report:", error);
    return NextResponse.json(
      { error: "Error al crear reporte" },
      { status: 500 }
    );
  }
}
