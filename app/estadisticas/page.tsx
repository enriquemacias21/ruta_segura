"use client";

import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  AlertTriangle,
  Heart,
  Lightbulb,
  Award,
  TrendingUp,
  TrendingDown,
  MapPin,
} from "lucide-react";
import useSWR from "swr";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const DANGER_COLORS = ["#22c55e", "#84cc16", "#eab308", "#f97316", "#ef4444"];
const EMOTION_COLORS = ["#ec4899", "#8b5cf6", "#3b82f6", "#10b981", "#f59e0b", "#6b7280"];

export default function EstadisticasPage() {
  const { data, isLoading } = useSWR("/api/stats", fetcher);
  const stats = data?.stats;

  const statCards = [
    {
      title: "Usuarios Registrados",
      value: stats?.totalUsers || 0,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
      trend: "+12%",
      trendUp: true,
    },
    {
      title: "Reportes Totales",
      value: stats?.totalReports || 0,
      icon: AlertTriangle,
      color: "bg-amber-100 text-amber-600",
      trend: "+8%",
      trendUp: true,
    },
    {
      title: "Registros Emocionales",
      value: stats?.totalEmotions || 0,
      icon: Heart,
      color: "bg-pink-100 text-pink-600",
      trend: "+25%",
      trendUp: true,
    },
    {
      title: "Iniciativas",
      value: stats?.totalInitiatives || 0,
      icon: Lightbulb,
      color: "bg-emerald-100 text-emerald-600",
      trend: "+5%",
      trendUp: true,
    },
    {
      title: "Embajadores Activos",
      value: stats?.totalAmbassadors || 0,
      icon: Award,
      color: "bg-purple-100 text-purple-600",
      trend: "+2",
      trendUp: true,
    },
  ];

  const dangerData =
    stats?.dangerStats?.map((item: { danger_level: number; count: string }) => ({
      name: `Nivel ${item.danger_level}`,
      value: parseInt(item.count),
      fill: DANGER_COLORS[item.danger_level - 1],
    })) || [];

  const emotionData =
    stats?.emotionStats?.map((item: { emotion: string; count: string }, index: number) => ({
      name: item.emotion,
      value: parseInt(item.count),
      fill: EMOTION_COLORS[index % EMOTION_COLORS.length],
    })) || [];

  const reportTypeData =
    stats?.recentReports?.map((item: { type: string; count: string }) => ({
      name: item.type,
      reportes: parseInt(item.count),
    })) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-muted rounded w-1/4" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-32 bg-muted rounded-xl" />
              ))}
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="h-80 bg-muted rounded-xl" />
              <div className="h-80 bg-muted rounded-xl" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Estadísticas</h1>
          <p className="text-muted-foreground mt-1">
            Panel de indicadores de la plataforma Rutas Seguras
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 mb-8">
          {statCards.map((stat) => (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div
                    className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}
                  >
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div
                    className={`flex items-center gap-1 text-xs font-medium ${
                      stat.trendUp ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {stat.trendUp ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {stat.trend}
                  </div>
                </div>
                <p className="text-2xl font-bold mt-4">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          {/* Danger Level Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                Distribución por Nivel de Peligro
              </CardTitle>
            </CardHeader>
            <CardContent>
              {dangerData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={dangerData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {dangerData.map((entry: { fill: string }, index: number) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  No hay datos de reportes aún
                </div>
              )}
            </CardContent>
          </Card>

          {/* Emotion Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-500" />
                Emociones Registradas (Últimos 7 días)
              </CardTitle>
            </CardHeader>
            <CardContent>
              {emotionData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={emotionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {emotionData.map((entry: { fill: string }, index: number) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  No hay registros emocionales aún
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Report Types */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Tipos de Reportes (Últimos 7 días)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {reportTypeData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={reportTypeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="reportes" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                No hay reportes en los últimos 7 días
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
