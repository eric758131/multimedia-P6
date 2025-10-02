import React from "react";
import ModeloLista from "./components/ModeloLista";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">encuentra tu nacionalizacion mediante tu nombre con Nationalize.io</h1>
        <p className="app-subtitle">Predicción de origen de nombres</p>
      </header>

      <main className="app-main">
        <ModeloLista />
      </main>
    </div>
  );
}

export default App;

