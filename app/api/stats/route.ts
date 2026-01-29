import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
  try {
    // Get counts
    const [
      usersCount,
      reportsCount,
      emotionsCount,
      initiativesCount,
      ambassadorsCount,
      recentReports,
      emotionStats,
      dangerStats,
    ] = await Promise.all([
      sql`SELECT COUNT(*) as count FROM users`,
      sql`SELECT COUNT(*) as count FROM reports`,
      sql`SELECT COUNT(*) as count FROM emotional_logs`,
      sql`SELECT COUNT(*) as count FROM initiatives`,
      sql`SELECT COUNT(*) as count FROM users WHERE role = 'ambassador'`,
      sql`
        SELECT type, COUNT(*) as count 
        FROM reports 
        WHERE created_at > NOW() - INTERVAL '7 days'
        GROUP BY type
      `,
      sql`
        SELECT emotion, COUNT(*) as count 
        FROM emotional_logs 
        WHERE created_at > NOW() - INTERVAL '7 days'
        GROUP BY emotion
        ORDER BY count DESC
        LIMIT 5
      `,
      sql`
        SELECT danger_level, COUNT(*) as count 
        FROM reports 
        GROUP BY danger_level
        ORDER BY danger_level
      `,
    ]);

    return NextResponse.json({
      stats: {
        totalUsers: parseInt(usersCount[0].count),
        totalReports: parseInt(reportsCount[0].count),
        totalEmotions: parseInt(emotionsCount[0].count),
        totalInitiatives: parseInt(initiativesCount[0].count),
        totalAmbassadors: parseInt(ambassadorsCount[0].count),
        recentReports,
        emotionStats,
        dangerStats,
      },
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    return NextResponse.json(
      { error: "Error al obtener estadísticas" },
      { status: 500 }
    );
  }
}
