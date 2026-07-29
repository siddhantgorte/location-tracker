import { useEffect } from "react";

import { getSocket } from "../socket/socket";

const LOCATION_UPDATE_INTERVAL = 3000;

const useLocation = () => {
  useEffect(() => {
    let lastSent = 0;

    if (!navigator.geolocation) {
      console.error("Geolocation is not supported.");
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const now = Date.now();

        if (now - lastSent < LOCATION_UPDATE_INTERVAL) {
          return;
        }

        lastSent = now;

        getSocket().emit("location:update", {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: now,
        });
      },
      (error) => {
        console.error(error.message);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 10000,
      }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, []);
};

export default useLocation;