import {
  SignIn,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/clerk-react";

import Home from "./pages/Home";
import useSocket from "./hooks/useSocket";

function App() {
  useSocket();

  return (
    <>
      <SignedOut>
        <SignIn />
      </SignedOut>

      <SignedIn>
        <div style={{ padding: "1rem" }}>
          <UserButton />
          <Home />
        </div>
      </SignedIn>
    </>
  );
}

export default App;