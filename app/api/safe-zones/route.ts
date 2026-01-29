import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");

    let zones;

    if (type) {
      zones = await sql`
        SELECT * FROM safe_zones
        WHERE type = ${type} AND is_active = true
        ORDER BY name ASC
      `;
    } else {
      zones = await sql`
        SELECT * FROM safe_zones
        WHERE is_active = true
        ORDER BY name ASC
      `;
    }

    return NextResponse.json({ zones });
  } catch (error) {
    console.error("Error fetching safe zones:", error);
    return NextResponse.json(
      { error: "Error al obtener zonas seguras" },
      { status: 500 }
    );
  }
}
