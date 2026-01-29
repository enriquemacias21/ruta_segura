"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useGeolocation } from "@/hooks/use-geolocation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Locate,
  AlertTriangle,
  Shield,
  Heart,
  Building,
  MapPin,
  Layers,
} from "lucide-react";
import L from "leaflet";

declare global {
  interface Window {
    L: typeof import("leaflet");
  }
}

interface Report {
  id: string;
  type: string;
  title: string;
  description?: string;
  latitude: number;
  longitude: number;
  danger_level: number;
  emotional_state?: string;
  created_at: string;
  user_name?: string;
}

interface SafeZone {
  id: string;
  name: string;
  type: string;
  latitude: number;
  longitude: number;
  address?: string;
  description?: string;
}

interface InteractiveMapProps {
  onLocationSelect?: (lat: number, lng: number) => void;
  selectedLocation?: { lat: number; lng: number } | null;
  mode?: "view" | "select";
}

export function InteractiveMap({
  onLocationSelect,
  selectedLocation,
  mode = "view",
}: InteractiveMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const selectedMarkerRef = useRef<L.Marker | null>(null);

  const { latitude, longitude, loading: geoLoading, requestLocation } = useGeolocation();

  const [reports, setReports] = useState<Report[]>([]);
  const [safeZones, setSafeZones] = useState<SafeZone[]>([]);
  const [showReports, setShowReports] = useState(true);
  const [showSafeZones, setShowSafeZones] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch data
  useEffect(() => {
    async function fetchData() {
      try {
        const [reportsRes, zonesRes] = await Promise.all([
          fetch("/api/reports"),
          fetch("/api/safe-zones"),
        ]);

        if (reportsRes.ok) {
          const data = await reportsRes.json();
          setReports(data.reports || []);
        }

        if (zonesRes.ok) {
          const data = await zonesRes.json();
          setSafeZones(data.zones || []);
        }
      } catch (error) {
        console.error("Error fetching map data:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const initMap = async () => {
      // Load Leaflet CSS
      if (!document.querySelector('link[href*="leaflet"]')) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(link);
      }

      // Load Leaflet JS
      if (!window.L) {
        await new Promise<void>((resolve) => {
          const script = document.createElement("script");
          script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
          script.onload = () => resolve();
          document.head.appendChild(script);
        });
      }

      // Centro de Portoviejo
      const center: [number, number] = [
        latitude || -1.0546,
        longitude || -80.4545,
      ];

      const map = L.map(mapRef.current!, {
        center,
        zoom: 14,
        zoomControl: false,
      });

      L.control.zoom({ position: "bottomright" }).addTo(map);

      // OpenStreetMap tiles
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      // Create markers layer
      markersLayerRef.current = L.layerGroup().addTo(map);

      // Handle click for location selection
      if (mode === "select") {
        map.on("click", (e: L.LeafletMouseEvent) => {
          const { lat, lng } = e.latlng;
          onLocationSelect?.(lat, lng);

          // Update or create selected marker
          if (selectedMarkerRef.current) {
            selectedMarkerRef.current.setLatLng([lat, lng]);
          } else {
            selectedMarkerRef.current = L.marker([lat, lng], {
              icon: L.divIcon({
                className: "custom-marker",
                html: `<div class="w-8 h-8 bg-primary rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                  </svg>
                </div>`,
                iconSize: [32, 32],
                iconAnchor: [16, 32],
              }),
            }).addTo(map);
          }
        });
      }

      mapInstanceRef.current = map;
    };

    initMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [latitude, longitude, mode, onLocationSelect]);

  // Update markers when data changes
  const updateMarkers = useCallback(() => {
    if (!markersLayerRef.current) return;

    markersLayerRef.current.clearLayers();

    // Add report markers
    if (showReports) {
      reports.forEach((report) => {
        const dangerColors: Record<number, string> = {
          1: "#22c55e",
          2: "#84cc16",
          3: "#eab308",
          4: "#f97316",
          5: "#ef4444",
        };

        const color = dangerColors[report.danger_level] || "#6b7280";

        const marker = L.marker([report.latitude, report.longitude], {
          icon: L.divIcon({
            className: "custom-marker",
            html: `<div style="background-color: ${color}" class="w-6 h-6 rounded-full border-2 border-white shadow-md flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                <path d="M12 2L2 22h20L12 2zm0 4l7.53 14H4.47L12 6z"/>
              </svg>
            </div>`,
            iconSize: [24, 24],
            iconAnchor: [12, 12],
          }),
        });

        marker.bindPopup(`
          <div class="p-2 min-w-48">
            <h3 class="font-semibold text-sm">${report.title}</h3>
            <p class="text-xs text-gray-600 mt-1">${report.description || "Sin descripción"}</p>
            <div class="flex items-center gap-2 mt-2">
              <span class="px-2 py-0.5 text-xs rounded-full" style="background-color: ${color}20; color: ${color}">
                Nivel ${report.danger_level}
              </span>
              ${report.emotional_state ? `<span class="text-xs text-gray-500">${report.emotional_state}</span>` : ""}
            </div>
            <p class="text-xs text-gray-400 mt-2">${new Date(report.created_at).toLocaleDateString("es-EC")}</p>
          </div>
        `);

        marker.addTo(markersLayerRef.current!);
      });
    }

    // Add safe zone markers
    if (showSafeZones) {
      safeZones.forEach((zone) => {
        const typeIcons: Record<string, string> = {
          police:
            '<path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>',
          hospital:
            '<path d="M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18c-4.41 0-8-3.59-8-8 0-1.85.63-3.55 1.69-4.9L16.9 18.31A7.902 7.902 0 0 1 12 20z"/>',
          university:
            '<path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/>',
          fire_station:
            '<path d="M12 12.9a2.1 2.1 0 0 0 2.1-2.1c0-.93-.6-1.72-1.44-2l-.66.92-.66-.92c-.84.28-1.44 1.07-1.44 2 0 1.16.94 2.1 2.1 2.1zm0-10.9C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8 0-1.85.63-3.55 1.69-4.9L16.9 18.31A7.902 7.902 0 0 1 12 20z"/>',
          community:
            '<path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>',
        };

        const icon = typeIcons[zone.type] || typeIcons.community;

        const marker = L.marker([zone.latitude, zone.longitude], {
          icon: L.divIcon({
            className: "custom-marker",
            html: `<div class="w-8 h-8 bg-secondary rounded-lg border-2 border-white shadow-md flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">${icon}</svg>
            </div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 16],
          }),
        });

        marker.bindPopup(`
          <div class="p-2 min-w-48">
            <h3 class="font-semibold text-sm">${zone.name}</h3>
            <p class="text-xs text-gray-600 mt-1">${zone.address || ""}</p>
            <p class="text-xs text-gray-500 mt-1">${zone.description || ""}</p>
            <span class="inline-block mt-2 px-2 py-0.5 text-xs rounded-full bg-green-100 text-green-700">
              Zona Segura
            </span>
          </div>
        `);

        marker.addTo(markersLayerRef.current!);
      });
    }
  }, [reports, safeZones, showReports, showSafeZones]);

  useEffect(() => {
    updateMarkers();
  }, [updateMarkers]);

  // Update selected location marker
  useEffect(() => {
    if (!selectedLocation || !mapInstanceRef.current) return;

    if (selectedMarkerRef.current) {
      selectedMarkerRef.current.setLatLng([
        selectedLocation.lat,
        selectedLocation.lng,
      ]);
    } else {
      selectedMarkerRef.current = L.marker(
        [selectedLocation.lat, selectedLocation.lng],
        {
          icon: L.divIcon({
            className: "custom-marker",
            html: `<div class="w-8 h-8 bg-primary rounded-full border-4 border-white shadow-lg flex items-center justify-center animate-pulse">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
            </svg>
          </div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 32],
          }),
        }
      ).addTo(mapInstanceRef.current);
    }

    mapInstanceRef.current.setView(
      [selectedLocation.lat, selectedLocation.lng],
      16
    );
  }, [selectedLocation]);

  const centerOnUser = () => {
    if (latitude && longitude && mapInstanceRef.current) {
      mapInstanceRef.current.setView([latitude, longitude], 16);
    } else {
      requestLocation();
    }
  };

  return (
    <div className="relative w-full h-full">
      <div ref={mapRef} className="w-full h-full rounded-xl overflow-hidden" />

      {/* Controls */}
      <div className="absolute top-4 left-4 z-[1000] flex flex-col gap-2">
        <Card className="shadow-lg">
          <CardHeader className="p-3 pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Capas
            </CardTitle>
          </CardHeader>
          <CardContent className="p-3 pt-0 space-y-2">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={showReports}
                onChange={(e) => setShowReports(e.target.checked)}
                className="rounded"
              />
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Reportes
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={showSafeZones}
                onChange={(e) => setShowSafeZones(e.target.checked)}
                className="rounded"
              />
              <Shield className="w-4 h-4 text-green-500" />
              Zonas Seguras
            </label>
          </CardContent>
        </Card>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-[1000]">
        <Card className="shadow-lg">
          <CardContent className="p-3">
            <p className="text-xs font-medium mb-2">Nivel de Peligro</p>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((level) => (
                <div key={level} className="flex flex-col items-center">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{
                      backgroundColor: ["#22c55e", "#84cc16", "#eab308", "#f97316", "#ef4444"][level - 1],
                    }}
                  />
                  <span className="text-xs text-muted-foreground">{level}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Location button */}
      <div className="absolute bottom-4 right-4 z-[1000]">
        <Button
          onClick={centerOnUser}
          size="icon"
          className="shadow-lg"
          disabled={geoLoading}
        >
          <Locate className={`w-5 h-5 ${geoLoading ? "animate-spin" : ""}`} />
        </Button>
      </div>

      {/* Loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-background/50 flex items-center justify-center z-[1001]">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-5 h-5 animate-bounce" />
            <span>Cargando mapa...</span>
          </div>
        </div>
      )}

      {mode === "select" && (
        <div className="absolute top-4 right-4 z-[1000]">
          <Card className="shadow-lg bg-primary text-primary-foreground">
            <CardContent className="p-3">
              <p className="text-sm font-medium">
                Haz clic en el mapa para seleccionar ubicación
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
