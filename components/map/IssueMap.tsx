"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { CivicIssue } from "@/types";
import { useRouter } from "next/navigation";

// Fix leaflet icon issue in Next.js
const customIcon = (color: string) => new L.Icon({
  iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const getMarkerColor = (issue: CivicIssue) => {
  if (issue.status === 'resolved') return 'green';
  if (issue.severityScore >= 7) return 'red';
  if (issue.severityScore >= 4) return 'orange';
  return 'gold'; // yellow
};

interface IssueMapProps {
  issues: CivicIssue[];
  center: { lat: number; lng: number };
  activeIssueId?: string;
}

function MapUpdater({ center, activeIssueId, issues }: IssueMapProps) {
  const map = useMap();
  
  useEffect(() => {
    if (activeIssueId) {
      const activeIssue = issues.find(i => i.id === activeIssueId);
      if (activeIssue) {
        map.setView([activeIssue.location.latitude, activeIssue.location.longitude], 16, { animate: true });
      }
    } else {
      map.setView([center.lat, center.lng], 14);
    }
  }, [activeIssueId, center, issues, map]);

  return null;
}

export default function IssueMap({ issues, center, activeIssueId }: IssueMapProps) {
  const router = useRouter();
  // Ensure we only render on client
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="h-full w-full bg-slate-100 animate-pulse" />;

  return (
    <div className="h-full w-full z-0 relative">
      <MapContainer 
        center={[center.lat, center.lng]} 
        zoom={14} 
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        
        {issues.map(issue => (
          <Marker 
            key={issue.id} 
            position={[issue.location.latitude, issue.location.longitude]}
            icon={customIcon(getMarkerColor(issue))}
            eventHandlers={{
              click: () => {
                router.push(`/issues/${issue.id}`);
              },
            }}
          >
            <Popup>
              <div className="text-sm font-semibold mb-1">{issue.title}</div>
              <div className="text-xs text-muted-foreground capitalize mb-2">{issue.status.replace('_', ' ')}</div>
              <button 
                className="text-xs text-primary underline"
                onClick={() => router.push(`/issues/${issue.id}`)}
              >
                View Details
              </button>
            </Popup>
          </Marker>
        ))}
        
        <MapUpdater center={center} activeIssueId={activeIssueId} issues={issues} />
      </MapContainer>
    </div>
  );
}
