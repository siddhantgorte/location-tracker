import {
  SignIn,
  SignedIn,
  SignedOut,
} from "@clerk/clerk-react";

import Home from "./pages/Home";
import useSocket from "./hooks/useSocket";

function App() {
  useSocket();

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", color: "#0f172a" }}>
      <SignedOut>
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
          }}
        >
          <SignIn routing="hash" />
        </div>
      </SignedOut>

      <SignedIn>
        <Home />
      </SignedIn>
    </div>
  );
}

export default App;