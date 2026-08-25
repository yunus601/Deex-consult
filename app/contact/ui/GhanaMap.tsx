"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

const ghanaCenter: [number, number] = [7.9465, -1.0232];

const ghanaMarker = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface GhanaMapProps {
  label?: string;
  zoom?: number;
}

export default function GhanaMap({ label = "Ghana", zoom = 6 }: GhanaMapProps) {
  return (
    <MapContainer
      center={ghanaCenter}
      zoom={zoom}
      scrollWheelZoom={false}
      className="h-full min-h-[260px] w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={ghanaCenter} icon={ghanaMarker}>
        <Popup>{label}</Popup>
      </Marker>
    </MapContainer>
  );
}
