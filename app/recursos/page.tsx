"use client";

import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BookOpen,
  Shield,
  Heart,
  Smartphone,
  ExternalLink,
  Play,
  FileText,
  Users,
  AlertTriangle,
  Lock,
} from "lucide-react";

const RESOURCES = {
  security: [
    {
      title: "Guía de Seguridad Urbana",
      description: "Consejos prácticos para desplazarte de forma segura por la ciudad",
      type: "Guía",
      icon: Shield,
    },
    {
      title: "Cómo reportar incidentes",
      description: "Tutorial paso a paso para usar el sistema de reportes",
      type: "Tutorial",
      icon: AlertTriangle,
    },
    {
      title: "Números de emergencia",
      description: "Contactos importantes: ECU 911, Policía, Bomberos",
      type: "Referencia",
      icon: FileText,
    },
    {
      title: "Rutas seguras en Portoviejo",
      description: "Mapa interactivo con las zonas más seguras de la ciudad",
      type: "Mapa",
      icon: Shield,
    },
  ],
  wellness: [
    {
      title: "Manejo del estrés académico",
      description: "Técnicas de relajación y mindfulness para estudiantes",
      type: "Curso",
      icon: Heart,
    },
    {
      title: "Primeros auxilios emocionales",
      description: "Cómo ayudar a alguien en crisis emocional",
      type: "Guía",
      icon: Heart,
    },
    {
      title: "Líneas de apoyo psicológico",
      description: "Servicios gratuitos de atención en salud mental",
      type: "Referencia",
      icon: Users,
    },
    {
      title: "Bienestar digital",
      description: "Cómo mantener un balance saludable con la tecnología",
      type: "Artículo",
      icon: Smartphone,
    },
  ],
  digital: [
    {
      title: "Seguridad en redes sociales",
      description: "Protege tu privacidad y datos personales en línea",
      type: "Curso",
      icon: Lock,
    },
    {
      title: "Detección de fake news",
      description: "Aprende a identificar información falsa",
      type: "Tutorial",
      icon: FileText,
    },
    {
      title: "Ciudadanía digital responsable",
      description: "Derechos y deberes en el mundo digital",
      type: "Guía",
      icon: Smartphone,
    },
    {
      title: "Uso seguro de WiFi público",
      description: "Protégete al conectarte en lugares públicos",
      type: "Tutorial",
      icon: Shield,
    },
  ],
};

const TYPE_COLORS: Record<string, string> = {
  Guía: "bg-blue-100 text-blue-700",
  Tutorial: "bg-green-100 text-green-700",
  Curso: "bg-purple-100 text-purple-700",
  Referencia: "bg-amber-100 text-amber-700",
  Artículo: "bg-pink-100 text-pink-700",
  Mapa: "bg-emerald-100 text-emerald-700",
};

export default function RecursosPage() {
  const renderResources = (resources: typeof RESOURCES.security) => (
    <div className="grid gap-4 sm:grid-cols-2">
      {resources.map((resource) => (
        <Card
          key={resource.title}
          className="hover:shadow-md transition-shadow cursor-pointer group"
        >
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                <resource.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-semibold group-hover:text-primary transition-colors">
                    {resource.title}
                  </h3>
                  <Badge
                    variant="secondary"
                    className={TYPE_COLORS[resource.type]}
                  >
                    {resource.type}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {resource.description}
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-3 -ml-2 gap-1 text-primary"
                >
                  Ver recurso
                  <ExternalLink className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">
            Recursos Educativos
          </h1>
          <p className="text-muted-foreground mt-1">
            Material de apoyo sobre seguridad urbana, bienestar emocional y
            ciudadanía digital
          </p>
        </div>

        {/* Featured Video */}
        <Card className="mb-8 overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="bg-gradient-to-br from-primary/20 to-secondary/20 p-8 flex items-center justify-center min-h-[250px]">
              <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                <Play className="w-8 h-8 text-primary-foreground ml-1" />
              </div>
            </div>
            <CardContent className="p-8 flex flex-col justify-center">
              <Badge variant="secondary" className="w-fit mb-4">
                Video Destacado
              </Badge>
              <h2 className="text-2xl font-bold mb-2">
                Introducción a Rutas Seguras UTM
              </h2>
              <p className="text-muted-foreground mb-4">
                Conoce cómo funciona la plataforma y cómo puedes contribuir a
                crear una comunidad más segura en Portoviejo.
              </p>
              <Button className="w-fit gap-2">
                <Play className="w-4 h-4" />
                Ver video (5 min)
              </Button>
            </CardContent>
          </div>
        </Card>

        {/* Resources Tabs */}
        <Tabs defaultValue="security">
          <TabsList className="mb-6 w-full sm:w-auto">
            <TabsTrigger value="security" className="gap-2">
              <Shield className="w-4 h-4" />
              <span className="hidden sm:inline">Seguridad</span>
            </TabsTrigger>
            <TabsTrigger value="wellness" className="gap-2">
              <Heart className="w-4 h-4" />
              <span className="hidden sm:inline">Bienestar</span>
            </TabsTrigger>
            <TabsTrigger value="digital" className="gap-2">
              <Smartphone className="w-4 h-4" />
              <span className="hidden sm:inline">Digital</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="security">
            <div className="mb-4">
              <h2 className="text-xl font-semibold">Seguridad Urbana</h2>
              <p className="text-muted-foreground">
                Recursos para mantenerte seguro en tus desplazamientos
              </p>
            </div>
            {renderResources(RESOURCES.security)}
          </TabsContent>

          <TabsContent value="wellness">
            <div className="mb-4">
              <h2 className="text-xl font-semibold">Bienestar Emocional</h2>
              <p className="text-muted-foreground">
                Herramientas para cuidar tu salud mental
              </p>
            </div>
            {renderResources(RESOURCES.wellness)}
          </TabsContent>

          <TabsContent value="digital">
            <div className="mb-4">
              <h2 className="text-xl font-semibold">Ciudadanía Digital</h2>
              <p className="text-muted-foreground">
                Aprende a navegar de forma segura y responsable
              </p>
            </div>
            {renderResources(RESOURCES.digital)}
          </TabsContent>
        </Tabs>

        {/* Emergency Contacts */}
        <Card className="mt-8 border-destructive/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-5 h-5" />
              Números de Emergencia
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { name: "ECU 911", number: "911", desc: "Emergencias generales" },
                { name: "Policía Nacional", number: "101", desc: "Seguridad ciudadana" },
                { name: "Bomberos", number: "102", desc: "Incendios y rescates" },
                { name: "Cruz Roja", number: "131", desc: "Emergencias médicas" },
              ].map((contact) => (
                <div
                  key={contact.name}
                  className="p-4 rounded-lg bg-muted text-center"
                >
                  <p className="text-2xl font-bold text-destructive">
                    {contact.number}
                  </p>
                  <p className="font-medium mt-1">{contact.name}</p>
                  <p className="text-xs text-muted-foreground">{contact.desc}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
