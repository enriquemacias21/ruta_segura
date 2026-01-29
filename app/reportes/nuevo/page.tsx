"use client";

import { useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { ReportForm } from "@/components/forms/report-form";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, LogIn } from "lucide-react";

export default function NuevoReportePage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-1/3" />
            <div className="h-64 bg-muted rounded" />
          </div>
        </main>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
          <Card>
            <CardContent className="p-12 text-center">
              <LogIn className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-xl font-semibold">
                Inicia sesión para reportar
              </h2>
              <p className="text-muted-foreground mt-2 mb-6">
                Necesitas una cuenta para crear reportes de seguridad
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

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link
            href="/reportes"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a reportes
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Nuevo Reporte</h1>
          <p className="text-muted-foreground mt-1">
            Ayuda a la comunidad reportando incidentes de seguridad
          </p>
        </div>

        <ReportForm onSuccess={() => router.push("/reportes")} />
      </main>
    </div>
  );
}
