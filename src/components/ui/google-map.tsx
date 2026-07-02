"use client";

import React, { useState, useEffect } from "react";
import { MapPin, ZoomIn, ZoomOut, Search, Compass, Info } from "lucide-react";
import { Complaint, Location } from "@/lib/api";

interface GoogleMapProps {
  center?: Location;
  zoom?: number;
  markers?: Complaint[];
  interactive?: boolean;
  onLocationSelect?: (loc: Location, address: string) => void;
  className?: string;
}

export function GoogleMap({
  center = { lat: 37.7749, lng: -122.4194 }, // default SF
  zoom = 13,
  markers = [],
  interactive = false,
  onLocationSelect,
  className = "",
}: GoogleMapProps) {
  const [selectedMarker, setSelectedMarker] = useState<Complaint | null>(null);
  const [userPlacedPin, setUserPlacedPin] = useState<Location | null>(null);
  const [mapCenter, setMapCenter] = useState<Location>(center);
  const [currentZoom, setCurrentZoom] = useState<number>(zoom);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setMapCenter(center);
  }, [center]);

  // Handler for clicking the mock map canvas
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;

    // Calculate approximate coordinates relative to SF center
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Translate click x,y to relative lat,lng offsets
    const latOffset = (y / rect.height - 0.5) * -0.05 * (15 / currentZoom);
    const lngOffset = (x / rect.width - 0.5) * 0.05 * (15 / currentZoom);

    const newLoc = {
      lat: Number((mapCenter.lat + latOffset).toFixed(4)),
      lng: Number((mapCenter.lng + lngOffset).toFixed(4)),
    };

    setUserPlacedPin(newLoc);

    // Mock reverse geocoding
    const neighborhoods = ["Mission District", "SoMa", "Nob Hill", "Marina", "Pacific Heights", "Castro", "Financial District"];
    const streets = ["Geary Blvd", "Valencia St", "Market St", "Lombard St", "Broadway", "Columbus Ave"];
    const randomNeighborhood = neighborhoods[Math.floor(Math.random() * neighborhoods.length)];
    const randomStreet = streets[Math.floor(Math.random() * streets.length)];
    const streetNo = Math.floor(100 + Math.random() * 800);
    const mockAddress = `${streetNo} ${randomStreet}, ${randomNeighborhood}, San Francisco, CA`;

    if (onLocationSelect) {
      onLocationSelect(newLoc, mockAddress);
    }
  };

  const zoomIn = () => setCurrentZoom((z) => Math.min(z + 1, 18));
  const zoomOut = () => setCurrentZoom((z) => Math.max(z - 1, 10));

  // Determine positions of pins relative to the map canvas
  const getPinStyle = (loc: Location) => {
    // Relative scaling centered at mapCenter
    const latDiff = loc.lat - mapCenter.lat;
    const lngDiff = loc.lng - mapCenter.lng;

    // Map coordinates to percentage (bounded -0.5 to 0.5, scaled by zoom)
    const scale = currentZoom * 40; // Zoom multiplier
    const top = 50 - latDiff * scale;
    const left = 50 + lngDiff * scale;

    return {
      top: `${Math.max(5, Math.min(95, top))}%`,
      left: `${Math.max(5, Math.min(95, left))}%`,
    };
  };

  return (
    <div className={`relative w-full h-full min-h-[350px] bg-[#0c0c0e] rounded-[1.5rem] overflow-hidden border border-white/10 group ${className}`}>
      {/* Dark Styled Background Grid mimicking premium map style */}
      <div
        className="absolute inset-0 cursor-crosshair overflow-hidden"
        onClick={handleMapClick}
        style={{
          backgroundImage: `
            radial-gradient(circle at center, transparent 0%, #050505 85%),
            linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "100% 100%, 40px 40px, 40px 40px",
          backgroundPosition: "center center, center center, center center",
        }}
      >
        {/* Abstract Map Aesthetics (Mocking streets, rivers, parks in dark luxury mode) */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.15] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          {/* Main Diagonal Rivers/Bays */}
          <path d="M-100,200 Q200,300 400,250 T900,400" fill="none" stroke="#22d3ee" strokeWidth="24" strokeLinecap="round" />
          <path d="M-50,600 Q300,500 600,700 T1100,500" fill="none" stroke="#22d3ee" strokeWidth="12" strokeLinecap="round" />
          {/* Primary Grids & Freeways */}
          <line x1="0" y1="150" x2="1200" y2="150" stroke="#a1a1aa" strokeWidth="4" />
          <line x1="0" y1="450" x2="1200" y2="450" stroke="#a1a1aa" strokeWidth="3" />
          <line x1="200" y1="0" x2="200" y2="800" stroke="#a1a1aa" strokeWidth="3" />
          <line x1="800" y1="0" x2="800" y2="800" stroke="#a1a1aa" strokeWidth="4" />
          {/* Secondary street networks */}
          <path d="M100,0 L100,800 M300,0 L300,800 M400,0 L400,800 M500,0 L500,800 M600,0 L600,800 M700,0 L700,800 M900,0 L900,800" stroke="#3f3f46" strokeWidth="1" strokeDasharray="5,5" />
          <path d="M0,100 L1200,100 M0,200 L1200,200 M0,300 L1200,300 M0,400 L1200,400 M0,500 L1200,500 M0,600 L1200,600 M0,700 L1200,700" stroke="#3f3f46" strokeWidth="1" strokeDasharray="5,5" />
          {/* Park Area */}
          <rect x="250" y="250" width="120" height="150" fill="#10b981" fillOpacity="0.3" rx="10" stroke="#10b981" strokeWidth="1" />
          <rect x="680" y="480" width="80" height="90" fill="#10b981" fillOpacity="0.3" rx="10" stroke="#10b981" strokeWidth="1" />
        </svg>

        {/* COMPLAINT MARKERS */}
        {markers.map((c) => {
          const style = getPinStyle(c.location);
          const isCritical = c.severity === "Critical" || c.severity === "High";
          return (
            <button
              key={c.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 group/marker z-10 focus:outline-none"
              style={style}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedMarker(c);
              }}
            >
              <div className="relative flex items-center justify-center">
                {/* Ping animation for high severity items */}
                {isCritical && (
                  <span className="absolute inline-flex h-8 w-8 rounded-full bg-red-500/30 animate-ping" />
                )}
                {/* Marker Pin */}
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center border shadow-lg transition-transform duration-300 hover:scale-125 ${
                    c.status === "Resolved"
                      ? "bg-emerald-500/90 border-emerald-400 text-white"
                      : isCritical
                      ? "bg-red-500/90 border-red-400 text-white"
                      : "bg-blue-500/90 border-blue-400 text-white"
                  }`}
                >
                  <MapPin size={12} className="fill-current" />
                </div>
              </div>
            </button>
          );
        })}

        {/* USER PLACED PIN (WHEN SUBMITTING COMPLAINT) */}
        {userPlacedPin && (
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none"
            style={getPinStyle(userPlacedPin)}
          >
            <div className="relative flex flex-col items-center">
              <span className="absolute inline-flex h-10 w-10 rounded-full bg-yellow-500/20 animate-ping" />
              <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center border-2 border-white text-zinc-950 shadow-xl">
                <MapPin size={16} className="fill-current animate-bounce" />
              </div>
              <div className="mt-1 bg-zinc-950/90 border border-yellow-500/30 text-[10px] text-yellow-400 px-2 py-0.5 rounded-md font-mono whitespace-nowrap shadow-xl">
                Target Spot Set
              </div>
            </div>
          </div>
        )}
      </div>

      {/* TOP CONTROLS: GOOGLE MAPS BRANDING AND MOCK SEARCH */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-30">
        <div className="flex items-center gap-2 bg-zinc-950/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full text-xs text-white/70 pointer-events-auto">
          <Compass size={14} className="text-blue-400 animate-spin-slow" />
          <span className="font-mono">Google Maps SDK V3 (Dark Style)</span>
        </div>
        <div className="flex items-center gap-2 bg-zinc-950/80 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs text-zinc-400">
          <Info size={12} className="text-zinc-500" />
          <span>{interactive ? "Click map to set location" : "Click pins to view details"}</span>
        </div>
      </div>

      {/* FLOATING MAP NAVIGATION TOOLS */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-1.5 z-30">
        <button
          onClick={zoomIn}
          className="w-9 h-9 rounded-lg bg-zinc-950/80 backdrop-blur-md border border-white/10 hover:bg-zinc-900 text-white flex items-center justify-center transition-all cursor-pointer"
        >
          <ZoomIn size={16} />
        </button>
        <button
          onClick={zoomOut}
          className="w-9 h-9 rounded-lg bg-zinc-950/80 backdrop-blur-md border border-white/10 hover:bg-zinc-900 text-white flex items-center justify-center transition-all cursor-pointer"
        >
          <ZoomOut size={16} />
        </button>
      </div>

      {/* MARKER DETAIL TOOLTIP / DRAWER */}
      {selectedMarker && (
        <div className="absolute bottom-4 left-4 right-4 md:right-auto md:w-96 bg-zinc-950/95 backdrop-blur-xl border border-white/15 p-4 rounded-[1.25rem] shadow-2xl z-30 animate-fade-in">
          <div className="flex justify-between items-start mb-2">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500">
                {selectedMarker.id}
              </span>
              <h4 className="text-sm font-semibold text-white/95">{selectedMarker.title}</h4>
            </div>
            <button
              onClick={() => setSelectedMarker(null)}
              className="text-xs text-zinc-500 hover:text-white"
            >
              Close
            </button>
          </div>
          <p className="text-xs text-zinc-400 mb-3 line-clamp-2">{selectedMarker.description}</p>
          <div className="grid grid-cols-2 gap-2 text-[11px] border-t border-white/5 pt-2.5">
            <div>
              <span className="text-zinc-500 block">Category</span>
              <span className="text-zinc-300 font-medium">{selectedMarker.category}</span>
            </div>
            <div>
              <span className="text-zinc-500 block">Severity</span>
              <span
                className={`font-semibold ${
                  selectedMarker.severity === "Critical" || selectedMarker.severity === "High"
                    ? "text-red-400"
                    : "text-amber-400"
                }`}
              >
                {selectedMarker.severity}
              </span>
            </div>
            <div className="col-span-2">
              <span className="text-zinc-500 block">Location Address</span>
              <span className="text-zinc-300 block truncate">{selectedMarker.address}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
