"use client";

import { Header } from "@/components/header";
import { InteractiveMap } from "@/components/map/interactive-map";
import { EmotionLogger } from "@/components/forms/emotion-logger";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import {
  AlertTriangle,
  Heart,
  Shield,
  MapPin,
  Clock,
  ChevronRight,
} from "lucide-react";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function MapaPage() {
  const { data: reportsData } = useSWR("/api/reports?limit=5", fetcher);
  const { data: zonesData } = useSWR("/api/safe-zones", fetcher);

  const recentReports = reportsData?.reports || [];
  const safeZones = zonesData?.zones || [];

  const getDangerColor = (level: number) => {
    const colors = [
      "bg-green-100 text-green-700",
      "bg-lime-100 text-lime-700",
      "bg-amber-100 text-amber-700",
      "bg-orange-100 text-orange-700",
      "bg-red-100 text-red-700",
    ];
    return colors[level - 1] || colors[2];
  };

  const getTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      theft: "Robo",
      assault: "Asalto",
      harassment: "Acoso",
      vandalism: "Vandalismo",
      lighting: "Iluminación",
      infrastructure: "Infraestructura",
      suspicious: "Sospechoso",
      other: "Otro",
    };
    return types[type] || type;
  };

  const getZoneTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      police: "Policía",
      hospital: "Hospital",
      university: "Universidad",
      fire_station: "Bomberos",
      community: "Centro Comunitario",
    };
    return types[type] || type;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
        {/* Map Section */}
        <div className="flex-1 relative">
          <InteractiveMap />

          {/* Quick Action Buttons */}
          <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
            <Link href="/reportes/nuevo">
              <Button className="gap-2 shadow-lg">
                <AlertTriangle className="w-4 h-4" />
                Nuevo Reporte
              </Button>
            </Link>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="w-full lg:w-96 border-l border-border bg-card overflow-y-auto">
          <Tabs defaultValue="emotions" className="h-full flex flex-col">
            <TabsList className="w-full rounded-none border-b border-border h-14 bg-transparent">
              <TabsTrigger
                value="emotions"
                className="flex-1 gap-2 data-[state=active]:bg-muted"
              >
                <Heart className="w-4 h-4" />
                Emociones
              </TabsTrigger>
              <TabsTrigger
                value="reports"
                className="flex-1 gap-2 data-[state=active]:bg-muted"
              >
                <AlertTriangle className="w-4 h-4" />
                Reportes
              </TabsTrigger>
              <TabsTrigger
                value="zones"
                className="flex-1 gap-2 data-[state=active]:bg-muted"
              >
                <Shield className="w-4 h-4" />
                Zonas
              </TabsTrigger>
            </TabsList>

            <div className="flex-1 overflow-y-auto p-4">
              <TabsContent value="emotions" className="mt-0 space-y-4">
                <EmotionLogger />
              </TabsContent>

              <TabsContent value="reports" className="mt-0 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Reportes Recientes</h3>
                  <Link href="/reportes">
                    <Button variant="ghost" size="sm" className="gap-1">
                      Ver todos
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>

                {recentReports.length === 0 ? (
                  <Card>
                    <CardContent className="p-6 text-center text-muted-foreground">
                      No hay reportes recientes
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-3">
                    {recentReports.map((report: {
                      id: string;
                      title: string;
                      type: string;
                      danger_level: number;
                      created_at: string;
                      address?: string;
                    }) => (
                      <Card key={report.id} className="overflow-hidden">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium truncate">
                                {report.title}
                              </h4>
                              <div className="flex items-center gap-2 mt-1">
                                <span
                                  className={`px-2 py-0.5 text-xs rounded-full ${getDangerColor(report.danger_level)}`}
                                >
                                  Nivel {report.danger_level}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {getTypeLabel(report.type)}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {new Date(report.created_at).toLocaleDateString(
                                "es-EC"
                              )}
                            </span>
                            {report.address && (
                              <span className="flex items-center gap-1 truncate">
                                <MapPin className="w-3 h-3 flex-shrink-0" />
                                {report.address}
                              </span>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                <Link href="/reportes/nuevo" className="block">
                  <Button variant="outline" className="w-full gap-2 bg-transparent">
                    <AlertTriangle className="w-4 h-4" />
                    Crear Nuevo Reporte
                  </Button>
                </Link>
              </TabsContent>

              <TabsContent value="zones" className="mt-0 space-y-4">
                <h3 className="font-semibold">Zonas Seguras</h3>

                {safeZones.length === 0 ? (
                  <Card>
                    <CardContent className="p-6 text-center text-muted-foreground">
                      Cargando zonas seguras...
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-3">
                    {safeZones.map((zone: {
                      id: string;
                      name: string;
                      type: string;
                      address?: string;
                      description?: string;
                    }) => (
                      <Card key={zone.id}>
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0">
                              <Shield className="w-5 h-5 text-secondary" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium">{zone.name}</h4>
                              <p className="text-xs text-muted-foreground mt-0.5">
                                {getZoneTypeLabel(zone.type)}
                              </p>
                              {zone.address && (
                                <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {zone.address}
                                </p>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            </div>
          </Tabs>
        </aside>
      </main>
    </div>
  );
}
