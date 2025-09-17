import React, { useState, useEffect } from "react";
import UsuarioList from "./UsuarioList";
import UsuarioSearch from "./UsuarioSearch";
import { usuarioService } from "../services/usuarioService";
import "./UsuarioManager.css";

const UsuarioManager = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadUsuarios();
  }, []);

  const loadUsuarios = async () => {
    try {
      setLoading(true);
      const data = await usuarioService.buscarTodos();
      setUsuarios(data);
      setError("");
    } catch (err) {
      setError("Erro ao carregar usuários: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (searchParams) => {
    try {
      setLoading(true);
      let data;

      if (searchParams.tipo === "nomeLogin") {
        data = await usuarioService.buscarPorNomeELogin(
          searchParams.nome,
          searchParams.login
        );
      } else if (searchParams.tipo === "periodo") {
        data = await usuarioService.buscarPorPeriodo(
          searchParams.dataInicio,
          searchParams.dataFim
        );
      } else {
        data = await usuarioService.buscarTodos();
      }

      setUsuarios(data);
      setError("");
    } catch (err) {
      setError("Erro na busca: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="usuario-manager">
      <div className="manager-section">
        <h2>Buscar Usuários</h2>
        <UsuarioSearch onSearch={handleSearch} onReset={loadUsuarios} />
      </div>

      <div className="manager-section">
        <h2>Lista de Usuários</h2>
        {error && <div className="error-message">{error}</div>}
        {loading ? (
          <div className="loading">Carregando...</div>
        ) : (
          <UsuarioList usuarios={usuarios} />
        )}
      </div>
    </div>
  );
};

export default UsuarioManager;