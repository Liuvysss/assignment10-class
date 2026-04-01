import Survey from "./components/Survey";
import ErrorBoundary from "./components/ErrorBoundary";

export default function App() {
  return (
    <div className="page">
      <div className="bg-overlay" />

      <main className="app">
        <header className="hero">
          <h1 className="logo">
            <span className="logo-mark">Spring</span>Bloom
          </h1>

          <p className="brand-subtitle">
            We'd love your feedback. Help us grow something beautiful.
          </p>
        </header>

        <Survey />
      </main>
    </div>
  );
}