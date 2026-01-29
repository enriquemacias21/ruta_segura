"use client";

import React from "react"

import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import {
  Lightbulb,
  Plus,
  MapPin,
  Clock,
  User,
  Heart,
  Shield,
  GraduationCap,
  Users,
  CheckCircle2,
} from "lucide-react";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const CATEGORIES: Record<string, { label: string; icon: React.ElementType; color: string }> = {
  mental_health: { label: "Salud Mental", icon: Heart, color: "bg-pink-100 text-pink-700" },
  security: { label: "Seguridad", icon: Shield, color: "bg-blue-100 text-blue-700" },
  education: { label: "Educación Digital", icon: GraduationCap, color: "bg-emerald-100 text-emerald-700" },
  community: { label: "Comunidad", icon: Users, color: "bg-amber-100 text-amber-700" },
  environment: { label: "Entorno", icon: MapPin, color: "bg-green-100 text-green-700" },
  support: { label: "Red de Apoyo", icon: Heart, color: "bg-purple-100 text-purple-700" },
  other: { label: "Otra", icon: Lightbulb, color: "bg-gray-100 text-gray-700" },
};

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  pending: { label: "Pendiente", color: "bg-amber-100 text-amber-700" },
  active: { label: "Activa", color: "bg-green-100 text-green-700" },
  completed: { label: "Completada", color: "bg-blue-100 text-blue-700" },
  rejected: { label: "Rechazada", color: "bg-red-100 text-red-700" },
};

export default function IniciativasPage() {
  const { data: allData, isLoading: loadingAll } = useSWR("/api/initiatives", fetcher);
  const { data: activeData, isLoading: loadingActive } = useSWR(
    "/api/initiatives?status=active",
    fetcher
  );

  const allInitiatives = allData?.initiatives || [];
  const activeInitiatives = activeData?.initiatives || [];

  const renderInitiativeCard = (initiative: {
    id: string;
    title: string;
    description: string;
    category: string;
    status: string;
    address?: string;
    created_at: string;
    creator_name?: string;
    participants?: number;
  }) => {
    const category = CATEGORIES[initiative.category] || CATEGORIES.other;
    const status = STATUS_LABELS[initiative.status] || STATUS_LABELS.pending;
    const CategoryIcon = category.icon;

    return (
      <Card key={initiative.id} className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className={`w-10 h-10 rounded-lg ${category.color} flex items-center justify-center`}>
              <CategoryIcon className="w-5 h-5" />
            </div>
            <Badge variant="outline" className={status.color}>
              {status.label}
            </Badge>
          </div>
          <CardTitle className="text-lg mt-3 line-clamp-2">
            {initiative.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
            {initiative.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="secondary">{category.label}</Badge>
          </div>

          <div className="space-y-2 text-xs text-muted-foreground">
            {initiative.address && (
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                <span className="truncate">{initiative.address}</span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {new Date(initiative.created_at).toLocaleDateString("es-EC", {
                  day: "numeric",
                  month: "short",
                })}
              </span>
              {initiative.creator_name && (
                <div className="flex items-center gap-1">
                  <Avatar className="w-5 h-5">
                    <AvatarFallback className="text-[10px]">
                      {initiative.creator_name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <span>{initiative.creator_name}</span>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderSkeleton = () => (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {[...Array(6)].map((_, i) => (
        <Card key={i} className="animate-pulse">
          <CardHeader>
            <div className="w-10 h-10 bg-muted rounded-lg" />
            <div className="h-5 bg-muted rounded w-3/4 mt-3" />
          </CardHeader>
          <CardContent>
            <div className="h-3 bg-muted rounded w-full mb-2" />
            <div className="h-3 bg-muted rounded w-2/3" />
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderEmpty = () => (
    <Card>
      <CardContent className="p-12 text-center">
        <Lightbulb className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold">No hay iniciativas</h3>
        <p className="text-muted-foreground mt-2">
          Sé el primero en proponer una iniciativa ciudadana
        </p>
        <Link href="/iniciativas/nueva" className="mt-4 inline-block">
          <Button>Crear Iniciativa</Button>
        </Link>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Iniciativas Ciudadanas
            </h1>
            <p className="text-muted-foreground mt-1">
              Propuestas de la comunidad para mejorar la seguridad y bienestar
            </p>
          </div>
          <Link href="/iniciativas/nueva">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Nueva Iniciativa
            </Button>
          </Link>
        </div>

        <Tabs defaultValue="all">
          <TabsList className="mb-6">
            <TabsTrigger value="all" className="gap-2">
              <Lightbulb className="w-4 h-4" />
              Todas
            </TabsTrigger>
            <TabsTrigger value="active" className="gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Activas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            {loadingAll ? (
              renderSkeleton()
            ) : allInitiatives.length === 0 ? (
              renderEmpty()
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {allInitiatives.map(renderInitiativeCard)}
              </div>
            )}
          </TabsContent>

          <TabsContent value="active">
            {loadingActive ? (
              renderSkeleton()
            ) : activeInitiatives.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <CheckCircle2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold">
                    No hay iniciativas activas
                  </h3>
                  <p className="text-muted-foreground mt-2">
                    Las iniciativas activas aparecerán aquí
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {activeInitiatives.map(renderInitiativeCard)}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
