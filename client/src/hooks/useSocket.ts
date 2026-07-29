import { useAuth } from "@clerk/clerk-react";
import { useEffect } from "react";

import { connectSocket } from "../socket/socket";
import { disconnectSocket } from "../socket/socket";

const useSocket = () => {
  const { getToken } = useAuth();

  useEffect(() => {
    let mounted = true;

    const initializeSocket = async () => {
      const token = await getToken();

      if (!mounted || !token) return;

      await connectSocket(token);
    };

    initializeSocket();

    return () => {
      mounted = false;
      disconnectSocket();
    };
  }, [getToken]);
};

export default useSocket;