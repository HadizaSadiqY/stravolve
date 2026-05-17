export default function App() {
  return (
    <div style={{ fontFamily: "Arial", padding: "40px" }}>
      
      <header style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>Stravolve Solutions</h1>
        <button>Work With Us</button>
      </header>

      <section style={{ marginTop: "60px", textAlign: "center" }}>
        <h2>Strategy. Transformation. Execution.</h2>
        <p>
          We help organisations turn complex problems into structured solutions.
        </p>

        <div style={{ marginTop: "30px" }}>
          <button style={{ marginRight: "10px" }}>Start a Conversation</button>
          <button>Explore Services</button>
        </div>
      </section>

      <footer style={{ marginTop: "80px", textAlign: "center" }}>
        <p>Stravolve Solutions © 2026</p>
      </footer>

    </div>
  );
}