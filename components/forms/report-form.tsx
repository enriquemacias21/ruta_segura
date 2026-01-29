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
import { Slider } from "@/components/ui/slider";
import {
  AlertTriangle,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { InteractiveMap } from "@/components/map/interactive-map";

const REPORT_TYPES = [
  { value: "theft", label: "Robo o Hurto" },
  { value: "assault", label: "Asalto" },
  { value: "harassment", label: "Acoso" },
  { value: "vandalism", label: "Vandalismo" },
  { value: "lighting", label: "Falta de Iluminación" },
  { value: "infrastructure", label: "Infraestructura Dañada" },
  { value: "suspicious", label: "Actividad Sospechosa" },
  { value: "other", label: "Otro" },
];

const EMOTIONS = [
  { value: "calm", label: "Tranquilo/a", emoji: "😌" },
  { value: "anxious", label: "Ansioso/a", emoji: "😰" },
  { value: "scared", label: "Asustado/a", emoji: "😨" },
  { value: "angry", label: "Enojado/a", emoji: "😠" },
  { value: "sad", label: "Triste", emoji: "😢" },
  { value: "stressed", label: "Estresado/a", emoji: "😫" },
];

interface ReportFormProps {
  onSuccess?: () => void;
}

export function ReportForm({ onSuccess }: ReportFormProps) {
  const { latitude, longitude } = useGeolocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    type: "",
    title: "",
    description: "",
    dangerLevel: 3,
    emotionalState: "",
    address: "",
  });

  const [selectedLocation, setSelectedLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  const handleLocationSelect = (lat: number, lng: number) => {
    setSelectedLocation({ lat, lng });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const location = selectedLocation || { lat: latitude, lng: longitude };

    if (!location.lat || !location.lng) {
      setError("Por favor selecciona una ubicación en el mapa");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/reports", {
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
        throw new Error(data.error || "Error al crear reporte");
      }

      setSuccess(true);
      setFormData({
        type: "",
        title: "",
        description: "",
        dangerLevel: 3,
        emotionalState: "",
        address: "",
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
            Reporte Enviado
          </h3>
          <p className="text-muted-foreground mt-2">
            Gracias por contribuir a la seguridad de la comunidad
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
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Información del Incidente
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="type">Tipo de Incidente *</Label>
              <Select
                value={formData.type}
                onValueChange={(value) =>
                  setFormData({ ...formData, type: value })
                }
              >
                <SelectTrigger id="type">
                  <SelectValue placeholder="Seleccionar tipo" />
                </SelectTrigger>
                <SelectContent>
                  {REPORT_TYPES.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Título *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="Breve descripción del incidente"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Detalla lo que ocurrió, cuándo y cualquier información relevante..."
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Dirección o Referencia</Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              placeholder="Ej: Calle Olmedo y 10 de Agosto"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Ubicación del Incidente
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] rounded-lg overflow-hidden border border-border">
            <InteractiveMap
              mode="select"
              onLocationSelect={handleLocationSelect}
              selectedLocation={selectedLocation}
            />
          </div>
          {selectedLocation && (
            <p className="text-sm text-muted-foreground mt-2">
              Ubicación seleccionada: {selectedLocation.lat.toFixed(6)},{" "}
              {selectedLocation.lng.toFixed(6)}
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Nivel de Peligrosidad</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-green-600">Bajo</span>
              <span className="text-amber-500">Medio</span>
              <span className="text-red-600">Alto</span>
            </div>
            <Slider
              value={[formData.dangerLevel]}
              onValueChange={([value]) =>
                setFormData({ ...formData, dangerLevel: value })
              }
              min={1}
              max={5}
              step={1}
              className="w-full"
            />
            <div className="flex justify-center">
              <span
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  formData.dangerLevel <= 2
                    ? "bg-green-100 text-green-700"
                    : formData.dangerLevel <= 3
                      ? "bg-amber-100 text-amber-700"
                      : "bg-red-100 text-red-700"
                }`}
              >
                Nivel {formData.dangerLevel} de 5
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Estado Emocional (Opcional)</CardTitle>
          <p className="text-sm text-muted-foreground">
            ¿Cómo te sientes respecto a este incidente?
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {EMOTIONS.map((emotion) => (
              <button
                key={emotion.value}
                type="button"
                onClick={() =>
                  setFormData({ ...formData, emotionalState: emotion.value })
                }
                className={`p-3 rounded-lg border-2 transition-all text-center ${
                  formData.emotionalState === emotion.value
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <span className="text-2xl block">{emotion.emoji}</span>
                <span className="text-xs mt-1 block">{emotion.label}</span>
              </button>
            ))}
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
        disabled={isSubmitting || !formData.type || !formData.title}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            <Send className="w-4 h-4 mr-2" />
            Enviar Reporte
          </>
        )}
      </Button>
    </form>
  );
}
