import { useState } from "react";
import Home from "./pages/Home";
import About from "./pages/About";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => setPage("home")}>Home</button>
      <button onClick={() => setPage("about")} style={{ marginLeft: 10 }}>
        About
      </button>

      <hr />

      {page === "home" && <Home />}
      {page === "about" && <About />}
    </div>
  );
}

export default App;
