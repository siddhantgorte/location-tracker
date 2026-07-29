import { Marker, Popup } from "react-leaflet";

import type { LocationData } from "../../types/location";

interface UserMarkerProps {
  user: LocationData;
}

const UserMarker = ({ user }: UserMarkerProps) => {
  return (
    <Marker
      position={[
        user.latitude,
        user.longitude,
      ]}
    >
      <Popup>
        {user.userId}
      </Popup>
    </Marker>
  );
};

export default UserMarker;