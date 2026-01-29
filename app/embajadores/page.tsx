"use client";

import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  Users,
  Award,
  MapPin,
  BookOpen,
  MessageSquare,
  Shield,
  Heart,
  GraduationCap,
  ArrowRight,
} from "lucide-react";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function EmbajadoresPage() {
  const { data: statsData } = useSWR("/api/stats", fetcher);
  const stats = statsData?.stats;

  const benefits = [
    {
      icon: Award,
      title: "Certificación",
      description:
        "Obtén un certificado oficial como Embajador Digital de la UTM",
    },
    {
      icon: GraduationCap,
      title: "Capacitación",
      description:
        "Acceso a talleres sobre seguridad urbana y ciudadanía digital",
    },
    {
      icon: Users,
      title: "Red de Contactos",
      description: "Conecta con otros embajadores y líderes comunitarios",
    },
    {
      icon: Heart,
      title: "Impacto Social",
      description:
        "Contribuye directamente al bienestar de tu comunidad",
    },
  ];

  const responsibilities = [
    "Promover buenas prácticas de seguridad digital en tu barrio",
    "Capacitar a ciudadanos en el uso de la plataforma",
    "Organizar actividades de sensibilización comunitaria",
    "Reportar y dar seguimiento a incidentes de seguridad",
    "Facilitar talleres de bienestar emocional",
    "Colaborar con autoridades locales",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-primary-foreground" />
              </div>
              <h1 className="text-4xl font-bold text-foreground mb-4">
                Embajadores Digitales UTM
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Red de universitarios comprometidos con la seguridad urbana, el
                bienestar emocional y la ciudadanía digital en el cantón
                Portoviejo
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/registro">
                  <Button size="lg" className="gap-2">
                    Conviértete en Embajador
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                  <BookOpen className="w-4 h-4" />
                  Conocer más
                </Button>
              </div>

              {stats && (
                <div className="grid grid-cols-3 gap-6 mt-12 max-w-md mx-auto">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-primary">
                      {stats.totalAmbassadors || 0}
                    </p>
                    <p className="text-sm text-muted-foreground">Embajadores</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-primary">12</p>
                    <p className="text-sm text-muted-foreground">Barrios</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-primary">+500</p>
                    <p className="text-sm text-muted-foreground">Capacitados</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-center mb-12">
              Beneficios de ser Embajador
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <Card key={benefit.title} className="text-center">
                  <CardContent className="pt-6">
                    <div className="w-14 h-14 rounded-xl bg-secondary/20 flex items-center justify-center mx-auto mb-4">
                      <benefit.icon className="w-7 h-7 text-secondary" />
                    </div>
                    <h3 className="font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Responsibilities Section */}
        <section className="py-16 bg-muted/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div>
                <h2 className="text-2xl font-bold mb-6">
                  Responsabilidades del Embajador
                </h2>
                <ul className="space-y-4">
                  {responsibilities.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs text-primary-foreground font-medium">
                          {index + 1}
                        </span>
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Requisitos</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Estudiante activo UTM</p>
                      <p className="text-sm text-muted-foreground">
                        Cualquier carrera y semestre
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Residente de Portoviejo</p>
                      <p className="text-sm text-muted-foreground">
                        Conocimiento del barrio asignado
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Compromiso social</p>
                      <p className="text-sm text-muted-foreground">
                        Mínimo 10 horas mensuales de voluntariado
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MessageSquare className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Habilidades comunicativas</p>
                      <p className="text-sm text-muted-foreground">
                        Capacidad de liderazgo y trabajo en equipo
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Ambassadors */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-center mb-12">
              Embajadores Destacados
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { name: "María García", area: "San Pablo", reports: 25 },
                { name: "Carlos Mendoza", area: "Centro", reports: 32 },
                { name: "Ana Rodríguez", area: "12 de Marzo", reports: 18 },
                { name: "Luis Cedeño", area: "Los Ceibos", reports: 21 },
              ].map((ambassador) => (
                <Card key={ambassador.name}>
                  <CardContent className="pt-6 text-center">
                    <Avatar className="w-16 h-16 mx-auto mb-4">
                      <AvatarFallback className="text-lg bg-primary text-primary-foreground">
                        {ambassador.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="font-semibold">{ambassador.name}</h3>
                    <p className="text-sm text-muted-foreground flex items-center justify-center gap-1 mt-1">
                      <MapPin className="w-3 h-3" />
                      {ambassador.area}
                    </p>
                    <Badge variant="secondary" className="mt-3">
                      {ambassador.reports} reportes
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold mb-4">
              ¿Listo para hacer la diferencia?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Únete a nuestra red de embajadores digitales y ayuda a construir
              una comunidad más segura y conectada
            </p>
            <Link href="/registro">
              <Button size="lg" className="gap-2">
                Postularme como Embajador
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
