"use client";

import React from "react"

import { useState } from "react";
import { useGeolocation } from "@/hooks/use-geolocation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Heart, Loader2, CheckCircle2, MapPin } from "lucide-react";

const EMOTIONS = [
  { value: "happy", label: "Feliz", emoji: "😊", color: "bg-green-100 border-green-300" },
  { value: "calm", label: "Tranquilo/a", emoji: "😌", color: "bg-blue-100 border-blue-300" },
  { value: "anxious", label: "Ansioso/a", emoji: "😰", color: "bg-amber-100 border-amber-300" },
  { value: "scared", label: "Asustado/a", emoji: "😨", color: "bg-orange-100 border-orange-300" },
  { value: "stressed", label: "Estresado/a", emoji: "😫", color: "bg-red-100 border-red-300" },
  { value: "sad", label: "Triste", emoji: "😢", color: "bg-purple-100 border-purple-300" },
  { value: "angry", label: "Enojado/a", emoji: "😠", color: "bg-red-100 border-red-300" },
  { value: "neutral", label: "Neutral", emoji: "😐", color: "bg-gray-100 border-gray-300" },
];

const CONTEXTS = [
  { value: "commute", label: "Desplazándome" },
  { value: "studying", label: "Estudiando" },
  { value: "working", label: "Trabajando" },
  { value: "walking", label: "Caminando" },
  { value: "waiting", label: "Esperando transporte" },
  { value: "night", label: "De noche" },
  { value: "alone", label: "Solo/a" },
  { value: "group", label: "En grupo" },
];

interface EmotionLoggerProps {
  onSuccess?: () => void;
  compact?: boolean;
}

export function EmotionLogger({ onSuccess, compact = false }: EmotionLoggerProps) {
  const { latitude, longitude, loading: geoLoading } = useGeolocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    emotion: "",
    intensity: 5,
    notes: "",
    context: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!latitude || !longitude) {
      setError("No se pudo obtener tu ubicación");
      return;
    }

    if (!formData.emotion) {
      setError("Por favor selecciona una emoción");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/emotions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          latitude,
          longitude,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Error al guardar");
      }

      setSuccess(true);
      setFormData({
        emotion: "",
        intensity: 5,
        notes: "",
        context: "",
      });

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
        <CardContent className="p-6 text-center">
          <CheckCircle2 className="w-12 h-12 text-secondary mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-secondary">Registrado</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Gracias por compartir cómo te sientes
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <Card>
        <CardHeader className={compact ? "pb-2" : ""}>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-pink-500" />
            ¿Cómo te sientes ahora?
          </CardTitle>
          {!compact && (
            <p className="text-sm text-muted-foreground">
              Registra tu estado emocional para contribuir al mapa de bienestar
            </p>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Location indicator */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            {geoLoading ? (
              <span>Obteniendo ubicación...</span>
            ) : latitude && longitude ? (
              <span>Ubicación detectada</span>
            ) : (
              <span className="text-amber-600">Ubicación no disponible</span>
            )}
          </div>

          {/* Emotions grid */}
          <div className="grid grid-cols-4 gap-2">
            {EMOTIONS.map((emotion) => (
              <button
                key={emotion.value}
                type="button"
                onClick={() => setFormData({ ...formData, emotion: emotion.value })}
                className={`p-2 rounded-lg border-2 transition-all text-center ${
                  formData.emotion === emotion.value
                    ? "border-primary bg-primary/10 scale-105"
                    : `${emotion.color} hover:scale-105`
                }`}
              >
                <span className="text-xl block">{emotion.emoji}</span>
                <span className="text-xs mt-0.5 block truncate">{emotion.label}</span>
              </button>
            ))}
          </div>

          {/* Intensity slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label>Intensidad</Label>
              <span className="text-sm text-muted-foreground">
                {formData.intensity}/10
              </span>
            </div>
            <Slider
              value={[formData.intensity]}
              onValueChange={([value]) =>
                setFormData({ ...formData, intensity: value })
              }
              min={1}
              max={10}
              step={1}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Leve</span>
              <span>Moderado</span>
              <span>Intenso</span>
            </div>
          </div>

          {/* Context */}
          {!compact && (
            <div className="space-y-2">
              <Label>Contexto (opcional)</Label>
              <div className="flex flex-wrap gap-2">
                {CONTEXTS.map((ctx) => (
                  <button
                    key={ctx.value}
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        context: formData.context === ctx.value ? "" : ctx.value,
                      })
                    }
                    className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                      formData.context === ctx.value
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-muted border-border hover:border-primary"
                    }`}
                  >
                    {ctx.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Notes */}
          {!compact && (
            <div className="space-y-2">
              <Label htmlFor="notes">Notas (opcional)</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                placeholder="¿Algo más que quieras compartir?"
                rows={2}
              />
            </div>
          )}

          {error && (
            <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
              {error}
            </div>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting || !formData.emotion || geoLoading}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Guardando...
              </>
            ) : (
              <>
                <Heart className="w-4 h-4 mr-2" />
                Registrar Emoción
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </form>
  );
}
