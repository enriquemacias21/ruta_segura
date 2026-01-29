import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "50");

    const emotions = await sql`
      SELECT e.*, u.name as user_name
      FROM emotional_logs e
      LEFT JOIN users u ON e.user_id = u.id
      ORDER BY e.created_at DESC
      LIMIT ${limit}
    `;

    return NextResponse.json({ emotions });
  } catch (error) {
    console.error("Error fetching emotions:", error);
    return NextResponse.json(
      { error: "Error al obtener registros emocionales" },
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
    const { emotion, intensity, latitude, longitude, notes, context } = body;

    if (!emotion || !intensity || !latitude || !longitude) {
      return NextResponse.json(
        { error: "Emoción, intensidad y ubicación son requeridos" },
        { status: 400 }
      );
    }

    const result = await sql`
      INSERT INTO emotional_logs (user_id, emotion, intensity, latitude, longitude, notes, context)
      VALUES (${user.id}, ${emotion}, ${intensity}, ${latitude}, ${longitude}, ${notes || null}, ${context || null})
      RETURNING *
    `;

    return NextResponse.json({
      emotionalLog: result[0],
      message: "Registro emocional guardado",
    });
  } catch (error) {
    console.error("Error creating emotional log:", error);
    return NextResponse.json(
      { error: "Error al guardar registro emocional" },
      { status: 500 }
    );
  }
}
