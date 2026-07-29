import { useEffect, useState } from "react";

import { getSocket } from "../socket/socket";
import { SOCKET_EVENTS } from "../constants/socket-events";
import type { LocationData } from "../types/location";

const useUsersLocation = () => {
  const [users, setUsers] = useState<Record<string, LocationData>>({});

  useEffect(() => {
    const socket = getSocket();

    const handleLocation = (location: LocationData) => {
      setUsers((prev) => ({
        ...prev,
        [location.userId]: location,
      }));
    };

    const handleInitialLocations = (locations: LocationData[]) => {
      const usersMap: Record<string, LocationData> = {};

      locations.forEach((location) => {
        usersMap[location.userId] = location;
      });

      setUsers(usersMap);
    };

    const handleUserOffline = ({ userId }: { userId: string }) => {
      setUsers((prev) => {
        const updated = { ...prev };

        delete updated[userId];

        return updated;
      });
    };

    socket.on(
      SOCKET_EVENTS.LOCATION_INITIAL,
      handleInitialLocations
    );

    socket.on(
      SOCKET_EVENTS.LOCATION_BROADCAST,
      handleLocation
    );

    socket.on(
      SOCKET_EVENTS.USER_OFFLINE,
      handleUserOffline
    );

    return () => {
      socket.off(
        SOCKET_EVENTS.LOCATION_INITIAL,
        handleInitialLocations
      );

      socket.off(
        SOCKET_EVENTS.LOCATION_BROADCAST,
        handleLocation
      );

      socket.off(
        SOCKET_EVENTS.USER_OFFLINE,
        handleUserOffline
      );
    };
  }, []);

  return users;
};

export default useUsersLocation;