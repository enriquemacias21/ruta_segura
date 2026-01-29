"use client";

import { useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  User,
  Mail,
  Calendar,
  Shield,
  AlertTriangle,
  Heart,
  Lightbulb,
  Settings,
  LogOut,
} from "lucide-react";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function PerfilPage() {
  const router = useRouter();
  const { user, isLoading, logout } = useAuth();
  const { data: reportsData } = useSWR(
    user ? "/api/reports" : null,
    fetcher
  );

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-32 bg-muted rounded-xl" />
            <div className="h-64 bg-muted rounded-xl" />
          </div>
        </main>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
          <Card>
            <CardContent className="p-12 text-center">
              <User className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-xl font-semibold">Inicia sesión</h2>
              <p className="text-muted-foreground mt-2 mb-6">
                Necesitas una cuenta para ver tu perfil
              </p>
              <div className="flex justify-center gap-4">
                <Link href="/login">
                  <Button>Iniciar Sesión</Button>
                </Link>
                <Link href="/registro">
                  <Button variant="outline">Crear Cuenta</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  const userReports = reportsData?.reports?.filter(
    (r: { user_id: string }) => r.user_id === user.id
  ) || [];

  const getRoleLabel = (role: string) => {
    const roles: Record<string, { label: string; color: string }> = {
      citizen: { label: "Ciudadano", color: "bg-gray-100 text-gray-700" },
      student: { label: "Estudiante UTM", color: "bg-blue-100 text-blue-700" },
      ambassador: { label: "Embajador Digital", color: "bg-purple-100 text-purple-700" },
      admin: { label: "Administrador", color: "bg-red-100 text-red-700" },
    };
    return roles[role] || roles.citizen;
  };

  const roleInfo = getRoleLabel(user.role);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <Avatar className="w-24 h-24">
                <AvatarFallback className="text-3xl bg-primary text-primary-foreground">
                  {user.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-2xl font-bold">{user.name}</h1>
                <p className="text-muted-foreground flex items-center justify-center sm:justify-start gap-2 mt-1">
                  <Mail className="w-4 h-4" />
                  {user.email}
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-3">
                  <Badge className={roleInfo.color}>{roleInfo.label}</Badge>
                  <Badge variant="outline" className="gap-1">
                    <Calendar className="w-3 h-3" />
                    Miembro desde 2024
                  </Badge>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon">
                  <Settings className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleLogout}
                  className="text-destructive hover:text-destructive bg-transparent"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3 mb-6">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mx-auto mb-3">
                <AlertTriangle className="w-6 h-6 text-amber-600" />
              </div>
              <p className="text-2xl font-bold">{userReports.length}</p>
              <p className="text-sm text-muted-foreground">Reportes</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center mx-auto mb-3">
                <Heart className="w-6 h-6 text-pink-600" />
              </div>
              <p className="text-2xl font-bold">0</p>
              <p className="text-sm text-muted-foreground">Registros emocionales</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mx-auto mb-3">
                <Lightbulb className="w-6 h-6 text-emerald-600" />
              </div>
              <p className="text-2xl font-bold">0</p>
              <p className="text-sm text-muted-foreground">Iniciativas</p>
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Acciones Rápidas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/reportes/nuevo" className="block">
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <AlertTriangle className="w-4 h-4" />
                Crear nuevo reporte
              </Button>
            </Link>
            <Link href="/iniciativas/nueva" className="block">
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <Lightbulb className="w-4 h-4" />
                Proponer iniciativa
              </Button>
            </Link>
            <Link href="/mapa" className="block">
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <Heart className="w-4 h-4" />
                Registrar estado emocional
              </Button>
            </Link>
            {user.role === "citizen" && (
              <Link href="/embajadores" className="block">
                <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                  <Shield className="w-4 h-4" />
                  Convertirme en Embajador
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
