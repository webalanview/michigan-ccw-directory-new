import { useEffect, useRef } from "react";

interface Center {
  name: string;
  slug: string;
  website: string;
  address: { city: string; county: string; lat: number; lng: number };
  classes: { price: number }[];
}

interface CenterMapProps {
  centers: Center[];
}

export default function CenterMap({ centers }: CenterMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current || typeof (window as any).L === "undefined") return;
    if (mapInstance.current) return;

    const L = (window as any).L;

    const map = L.map(mapRef.current, { zoomControl: false }).setView([44.3148, -85.6024], 6);
    L.control.zoom({ position: "bottomright" }).addTo(map);

    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://openstreetmap.org">OSM</a> &copy; <a href="https://carto.com">CARTO</a>',
      maxZoom: 19,
    }).addTo(map);

    const markers = L.markerClusterGroup({
      iconCreateFunction: function (cluster: any) {
        return L.divIcon({
          html: '<div style="background:linear-gradient(135deg,#9a5c3d,#c4713f);color:#faf9f7;border-radius:50%;width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;box-shadow:0 4px 12px rgba(154,92,61,0.35);">' + cluster.getChildCount() + "</div>",
          className: "",
          iconSize: [36, 36],
        });
      },
    });

    const icon = L.divIcon({
      html: '<div style="width:14px;height:14px;border-radius:50%;background:linear-gradient(135deg,#9a5c3d,#c4713f);border:2px solid #fff;box-shadow:0 2px 6px rgba(154,92,61,0.35);"></div>',
      className: "",
      iconSize: [14, 14],
      iconAnchor: [7, 7],
    });

    centers.forEach((center) => {
      if (center.address.lat && center.address.lng) {
        const minPrice =
          center.classes.length > 0
            ? Math.min(...center.classes.map((c) => c.price))
            : "N/A";
        const marker = L.marker([center.address.lat, center.address.lng], { icon });
        marker.bindPopup(
          '<div style="min-width:200px;font-family:Inter,system-ui,sans-serif;">' +
            '<strong style="display:block;margin-bottom:2px;">' + center.name + "</strong>" +
            '<span style="color:#64748b;font-size:12px;">' + center.address.city + ", " + center.address.county + " County</span><br/>" +
            '<span style="color:#9a5c3d;font-weight:700;display:block;margin:4px 0;">From $' + minPrice + "</span>" +
            '<div style="display:flex;flex-direction:column;gap:6px;margin-top:8px;">' +
              '<a href="/centers/' + center.slug + '" style="color:#9a5c3d;font-size:13px;font-weight:600;text-decoration:none;">View Details &rarr;</a>' +
              '<a href="' + center.website + '" target="_blank" rel="noopener noreferrer" style="color:#64748b;font-size:12px;font-weight:500;text-decoration:underline;">Visit Website</a>' +
            '</div>' +
          '</div>'
        );
        markers.addLayer(marker);
      }
    });

    map.addLayer(markers);

    const bounds = markers.getBounds();
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [40, 40] });
    }

    mapInstance.current = map;

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, [centers]);

  return (
    <div className="rounded-xl overflow-hidden border border-border shadow-sm">
      <div ref={mapRef} style={{ height: 480, width: "100%" }} />
    </div>
  );
}
