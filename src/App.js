import React from "react";
import "./App.css";
import UsuarioManager from "./components/UsuarioManager";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Sistema de Gerenciamento de Usuários</h1>
      </header>
      <main>
        <UsuarioManager />
      </main>
    </div>
  );
}

export default App;
