"use client";

import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmotionLogger } from "@/components/forms/emotion-logger";
import {
  MapPin,
  Shield,
  Users,
  Heart,
  ArrowRight,
  AlertTriangle,
  Lightbulb,
  GraduationCap,
  BarChart3,
} from "lucide-react";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function HomePage() {
  const { data: statsData } = useSWR("/api/stats", fetcher);
  const stats = statsData?.stats;

  const features = [
    {
      icon: MapPin,
      title: "Mapeo de Rutas Seguras",
      description:
        "Visualiza zonas seguras e incidentes reportados en tiempo real para planificar tus desplazamientos.",
      href: "/mapa",
      color: "bg-primary/10 text-primary",
    },
    {
      icon: Heart,
      title: "Bienestar Emocional",
      description:
        "Registra tu estado emocional y contribuye al mapa de bienestar comunitario.",
      href: "/mapa",
      color: "bg-pink-100 text-pink-600",
    },
    {
      icon: AlertTriangle,
      title: "Sistema de Reportes",
      description:
        "Reporta incidentes de seguridad para alertar a la comunidad y autoridades.",
      href: "/reportes",
      color: "bg-amber-100 text-amber-600",
    },
    {
      icon: Lightbulb,
      title: "Iniciativas Ciudadanas",
      description:
        "Propón y descubre proyectos comunitarios para mejorar la seguridad y el bienestar.",
      href: "/iniciativas",
      color: "bg-secondary/20 text-secondary",
    },
    {
      icon: Users,
      title: "Embajadores Digitales",
      description:
        "Red de universitarios promoviendo buenas prácticas de ciudadanía digital.",
      href: "/embajadores",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: GraduationCap,
      title: "Recursos Educativos",
      description:
        "Aprende sobre seguridad urbana, bienestar emocional y alfabetización digital.",
      href: "/recursos",
      color: "bg-emerald-100 text-emerald-600",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-medium">
                <Shield className="w-4 h-4" />
                Universidad Técnica de Manabí
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
                Rutas Seguras
                <span className="text-primary block">Portoviejo</span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                Plataforma colaborativa que integra seguridad urbana, bienestar
                emocional y ciudadanía digital para la comunidad universitaria y
                el cantón Portoviejo.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/mapa">
                  <Button size="lg" className="gap-2">
                    <MapPin className="w-5 h-5" />
                    Ver Mapa
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/reportes/nuevo">
                  <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                    <AlertTriangle className="w-5 h-5" />
                    Reportar Incidente
                  </Button>
                </Link>
              </div>

              {/* Quick Stats */}
              {stats && (
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {stats.totalUsers}
                    </p>
                    <p className="text-sm text-muted-foreground">Usuarios</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {stats.totalReports}
                    </p>
                    <p className="text-sm text-muted-foreground">Reportes</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {stats.totalInitiatives}
                    </p>
                    <p className="text-sm text-muted-foreground">Iniciativas</p>
                  </div>
                </div>
              )}
            </div>

            {/* Emotion Logger Widget */}
            <div className="lg:pl-8">
              <EmotionLogger compact />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground">
              Tres Componentes Integrados
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Una solución interdisciplinaria que combina trabajo social,
              psicología, derecho, sociología, bibliotecología e ingeniería
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Link key={feature.title} href={feature.href}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardHeader>
                    <div
                      className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <CardTitle className="group-hover:text-primary transition-colors">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-foreground">
              Únete a la comunidad segura
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Regístrate para reportar incidentes, proponer iniciativas y
              convertirte en embajador digital de tu barrio.
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/registro">
                <Button size="lg">Crear Cuenta</Button>
              </Link>
              <Link href="/estadisticas">
                <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                  <BarChart3 className="w-5 h-5" />
                  Ver Estadísticas
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              <span className="font-semibold">Rutas Seguras UTM</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Universidad Técnica de Manabí - Portoviejo, Ecuador
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
