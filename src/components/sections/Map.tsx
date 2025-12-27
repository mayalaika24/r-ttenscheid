import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import L, { type LatLngTuple } from "leaflet";
import icon from "/icons/location.svg";
import useLocalTranslation from "../../hooks/useLocalTranslation";

let DefaultIcon = L.divIcon({
  html: `<img src="${icon}" style="width: 30px; height: auto;" />`,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

function MyMap() {
  const position: LatLngTuple = [51.48835, 6.99387];
  const { t } = useLocalTranslation();

  return (
    <MapContainer
      className="rounded-xl"
      center={position}
      zoom={13}
      style={{ height: "335px", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position}>
        <Popup>
          {t("visit")} <br />
          Münchener Str. 100A 45145 Essen
        </Popup>
      </Marker>
    </MapContainer>
  );
}

export default MyMap;
