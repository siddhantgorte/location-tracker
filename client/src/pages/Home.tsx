import { UserButton } from "@clerk/clerk-react";

import MapView from "../components/map/MapView";
import useLocation from "../hooks/useLocation";

const Home = () => {
  useLocation();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", padding: "1rem" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1rem 1.25rem",
          borderRadius: "16px",
          background: "linear-gradient(135deg, #0f172a 0%, #2563eb 100%)",
          color: "white",
          boxShadow: "0 12px 30px rgba(15, 23, 42, 0.18)",
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: "1.25rem" }}>TrackSphere Live Map</h2>
          <p style={{ margin: "0.35rem 0 0", opacity: 0.9 }}>
            Share your location and monitor nearby users in real time.
          </p>
        </div>
        <UserButton />
      </div>

      <div
        style={{
          borderRadius: "20px",
          overflow: "hidden",
          border: "1px solid #e2e8f0",
          boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
          background: "white",
        }}
      >
        <MapView />
      </div>
    </div>
  );
};

export default Home;