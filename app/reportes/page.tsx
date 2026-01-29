"use client";

import { Header } from "@/components/header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  AlertTriangle,
  Plus,
  MapPin,
  Clock,
  User,
  Filter,
} from "lucide-react";
import useSWR from "swr";
import { useState } from "react";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const REPORT_TYPES: Record<string, string> = {
  theft: "Robo",
  assault: "Asalto",
  harassment: "Acoso",
  vandalism: "Vandalismo",
  lighting: "Iluminación",
  infrastructure: "Infraestructura",
  suspicious: "Sospechoso",
  other: "Otro",
};

export default function ReportesPage() {
  const [filter, setFilter] = useState<string>("");
  const { data, isLoading } = useSWR(
    `/api/reports${filter ? `?type=${filter}` : ""}`,
    fetcher
  );

  const reports = data?.reports || [];

  const getDangerColor = (level: number) => {
    const colors = [
      "bg-green-100 text-green-700 border-green-200",
      "bg-lime-100 text-lime-700 border-lime-200",
      "bg-amber-100 text-amber-700 border-amber-200",
      "bg-orange-100 text-orange-700 border-orange-200",
      "bg-red-100 text-red-700 border-red-200",
    ];
    return colors[level - 1] || colors[2];
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Reportes</h1>
            <p className="text-muted-foreground mt-1">
              Incidentes reportados por la comunidad
            </p>
          </div>
          <Link href="/reportes/nuevo">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Nuevo Reporte
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          <Button
            variant={filter === "" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("")}
            className="gap-2"
          >
            <Filter className="w-4 h-4" />
            Todos
          </Button>
          {Object.entries(REPORT_TYPES).map(([value, label]) => (
            <Button
              key={value}
              variant={filter === value ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(value)}
            >
              {label}
            </Button>
          ))}
        </div>

        {/* Reports List */}
        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-4 bg-muted rounded w-3/4 mb-4" />
                  <div className="h-3 bg-muted rounded w-1/2 mb-2" />
                  <div className="h-3 bg-muted rounded w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : reports.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold">No hay reportes</h3>
              <p className="text-muted-foreground mt-2">
                {filter
                  ? "No hay reportes de este tipo"
                  : "Sé el primero en reportar un incidente"}
              </p>
              <Link href="/reportes/nuevo" className="mt-4 inline-block">
                <Button>Crear Reporte</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reports.map(
              (report: {
                id: string;
                title: string;
                description?: string;
                type: string;
                danger_level: number;
                emotional_state?: string;
                address?: string;
                created_at: string;
                user_name?: string;
              }) => (
                <Card
                  key={report.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <h3 className="font-semibold text-foreground line-clamp-2">
                        {report.title}
                      </h3>
                      <Badge
                        variant="outline"
                        className={getDangerColor(report.danger_level)}
                      >
                        Nivel {report.danger_level}
                      </Badge>
                    </div>

                    {report.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {report.description}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-2 mb-3">
                      <Badge variant="secondary">
                        {REPORT_TYPES[report.type] || report.type}
                      </Badge>
                      {report.emotional_state && (
                        <Badge variant="outline">{report.emotional_state}</Badge>
                      )}
                    </div>

                    <div className="space-y-1 text-xs text-muted-foreground">
                      {report.address && (
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span className="truncate">{report.address}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(report.created_at).toLocaleDateString(
                            "es-EC",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </span>
                        {report.user_name && (
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {report.user_name}
                          </span>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            )}
          </div>
        )}
      </main>
    </div>
  );
}
