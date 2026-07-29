import { MapContainer, TileLayer } from "react-leaflet";

import useUsersLocation from "../../hooks/useUsersLocation";
import UserMarker from "./UserMarker";

const DEFAULT_CENTER: [number, number] = [19.076, 72.8777];

const MapView = () => {
  const users = useUsersLocation();

  return (
    <MapContainer
      center={DEFAULT_CENTER}
      zoom={13}
      style={{
        height: "100vh",
        width: "100%",
      }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {Object.values(users).map((user) => (
        <UserMarker
          key={user.userId}
          user={user}
        />
      ))}
    </MapContainer>
  );
};

export default MapView;