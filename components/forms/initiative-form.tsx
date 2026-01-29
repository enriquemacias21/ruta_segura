"use client";

import React from "react"

import { useState } from "react";
import { useGeolocation } from "@/hooks/use-geolocation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Lightbulb, Send, Loader2, CheckCircle2 } from "lucide-react";
import { InteractiveMap } from "@/components/map/interactive-map";

const CATEGORIES = [
  { value: "mental_health", label: "Salud Mental" },
  { value: "security", label: "Seguridad Ciudadana" },
  { value: "education", label: "Educación Digital" },
  { value: "community", label: "Integración Comunitaria" },
  { value: "environment", label: "Mejora del Entorno" },
  { value: "support", label: "Red de Apoyo" },
  { value: "other", label: "Otra" },
];

interface InitiativeFormProps {
  onSuccess?: () => void;
}

export function InitiativeForm({ onSuccess }: InitiativeFormProps) {
  const { latitude, longitude } = useGeolocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    address: "",
    contactEmail: "",
    contactPhone: "",
  });

  const [selectedLocation, setSelectedLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const location = selectedLocation || { lat: latitude, lng: longitude };

    try {
      const response = await fetch("/api/initiatives", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          latitude: location.lat,
          longitude: location.lng,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Error al crear iniciativa");
      }

      setSuccess(true);
      setFormData({
        title: "",
        description: "",
        category: "",
        address: "",
        contactEmail: "",
        contactPhone: "",
      });
      setSelectedLocation(null);

      setTimeout(() => {
        setSuccess(false);
        onSuccess?.();
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <Card className="border-secondary">
        <CardContent className="p-8 text-center">
          <CheckCircle2 className="w-16 h-16 text-secondary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-secondary">
            Iniciativa Creada
          </h3>
          <p className="text-muted-foreground mt-2">
            Tu propuesta será revisada por el equipo
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            Nueva Iniciativa Ciudadana
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="title">Título de la Iniciativa *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="Nombre de tu propuesta"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Categoría *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) =>
                  setFormData({ ...formData, category: value })
                }
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="Seleccionar categoría" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Describe tu iniciativa, objetivos y cómo puede beneficiar a la comunidad..."
              rows={5}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Ubicación / Zona de Impacto</Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              placeholder="Ej: Barrio San Pablo, Centro de Portoviejo"
            />
          </div>

          <div className="h-[250px] rounded-lg overflow-hidden border border-border">
            <InteractiveMap
              mode="select"
              onLocationSelect={(lat, lng) =>
                setSelectedLocation({ lat, lng })
              }
              selectedLocation={selectedLocation}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Información de Contacto</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="contactEmail">Email de Contacto</Label>
              <Input
                id="contactEmail"
                type="email"
                value={formData.contactEmail}
                onChange={(e) =>
                  setFormData({ ...formData, contactEmail: e.target.value })
                }
                placeholder="tu@email.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contactPhone">Teléfono</Label>
              <Input
                id="contactPhone"
                type="tel"
                value={formData.contactPhone}
                onChange={(e) =>
                  setFormData({ ...formData, contactPhone: e.target.value })
                }
                placeholder="0999999999"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {error && (
        <div className="p-4 rounded-lg bg-destructive/10 text-destructive text-sm">
          {error}
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={
          isSubmitting ||
          !formData.title ||
          !formData.description ||
          !formData.category
        }
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            <Send className="w-4 h-4 mr-2" />
            Proponer Iniciativa
          </>
        )}
      </Button>
    </form>
  );
}
