import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { useEffect } from "react";
import L from "leaflet";
import { LOCATIONS, type Location } from "../../data/cafeInfo";

function markerIcon(active: boolean) {
  return L.divIcon({
    className: "custom-gold-marker",
    html: `<div style="
      width: ${active ? 28 : 20}px; height: ${active ? 28 : 20}px;
      background: ${active ? "#c9a84c" : "#8a7a52"};
      border: 3px solid #f5ede0;
      border-radius: 50%;
      box-shadow: 0 4px 12px rgba(0,0,0,0.4);
    "></div>`,
    iconSize: [active ? 28 : 20, active ? 28 : 20],
    iconAnchor: [active ? 14 : 10, active ? 14 : 10],
    popupAnchor: [0, -14],
  });
}

function FlyToActive({ location }: { location: Location }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([location.lat, location.lng], 15, { duration: 0.8 });
  }, [location, map]);
  return null;
}

export function ContactMap({ activeLocationId }: { activeLocationId: string }) {
  const active = LOCATIONS.find((l) => l.id === activeLocationId) ?? LOCATIONS[0];

  return (
    <div
      className="isolate relative z-0 min-h-[320px] w-full md:min-h-[560px]"
      aria-label="Map showing Brew & Co locations"
    >
      <MapContainer
        center={[active.lat, active.lng]}
        zoom={15}
        scrollWheelZoom={false}
        className="h-full min-h-[320px] w-full md:min-h-[560px]"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        {LOCATIONS.map((loc) => (
          <Marker
            key={loc.id}
            position={[loc.lat, loc.lng]}
            icon={markerIcon(loc.id === active.id)}
          >
            <Popup>
              <strong>{loc.name}</strong>
              <br />
              {loc.street}
              <br />
              {loc.city}
            </Popup>
          </Marker>
        ))}
        <FlyToActive location={active} />
      </MapContainer>
    </div>
  );
}
