import React, { useState } from "react";
import "./UsuarioSearch.css";

const UsuarioSearch = ({ onSearch, onReset }) => {
  const [searchType, setSearchType] = useState("todos");
  const [searchData, setSearchData] = useState({
    nome: "",
    login: "",
    dataInicio: "",
    dataFim: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (searchType === "todos") {
      onReset();
      return;
    }

    if (searchType === "nomeLogin") {
      if (!searchData.nome.trim() && !searchData.login.trim()) {
        alert("Por favor, informe pelo menos um dos campos: nome ou login");
        return;
      }
      
      onSearch({
        tipo: "nomeLogin",
        nome: searchData.nome.trim() || null,
        login: searchData.login.trim() || null,
      });
    } else if (searchType === "periodo") {
      if (!searchData.dataInicio || !searchData.dataFim) {
        alert("Por favor, informe as duas datas para busca por período");
        return;
      }

      const inicio = new Date(searchData.dataInicio);
      const fim = new Date(searchData.dataFim);
      
      if (inicio > fim) {
        alert("A data de início não pode ser maior que a data de fim");
        return;
      }

      // Convert from YYYY-MM-DD to DD/MM/YYYY
      const formatDate = (dateStr) => {
        const [year, month, day] = dateStr.split("-");
        return `${day}/${month}/${year}`;
      };

      onSearch({
        tipo: "periodo",
        dataInicio: formatDate(searchData.dataInicio),
        dataFim: formatDate(searchData.dataFim),
      });
    }
  };

  const handleReset = () => {
    setSearchType("todos");
    setSearchData({
      nome: "",
      login: "",
      dataInicio: "",
      dataFim: "",
    });
    onReset();
  };

  const getCurrentDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getOneMonthAgo = () => {
    const date = new Date();
    date.setMonth(date.getMonth() - 1);
    return date.toISOString().split('T')[0];
  };

  return (
    <div className="usuario-search">
      <form onSubmit={handleSearch}>
        <div className="search-type-group">
          <label>
            <input
              type="radio"
              value="todos"
              checked={searchType === "todos"}
              onChange={(e) => setSearchType(e.target.value)}
            />
            <span className="radio-label">Todos os usuários</span>
          </label>

          <label>
            <input
              type="radio"
              value="nomeLogin"
              checked={searchType === "nomeLogin"}
              onChange={(e) => setSearchType(e.target.value)}
            />
            <span className="radio-label">Buscar por nome e/ou login</span>
          </label>

          <label>
            <input
              type="radio"
              value="periodo"
              checked={searchType === "periodo"}
              onChange={(e) => setSearchType(e.target.value)}
            />
            <span className="radio-label">Buscar por período de cadastro</span>
          </label>
        </div>

        {searchType === "nomeLogin" && (
          <div className="search-fields">
            <div className="form-group">
              <label htmlFor="searchNome">Nome (parte):</label>
              <input
                type="text"
                id="searchNome"
                name="nome"
                value={searchData.nome}
                onChange={handleChange}
                placeholder="Digite parte do nome do usuário"
              />
            </div>

            <div className="form-group">
              <label htmlFor="searchLogin">Login (parte):</label>
              <input
                type="text"
                id="searchLogin"
                name="login"
                value={searchData.login}
                onChange={handleChange}
                placeholder="Digite parte do login do usuário"
              />
            </div>
          </div>
        )}

        {searchType === "periodo" && (
          <div className="search-fields">
            <div className="form-group">
              <label htmlFor="dataInicio">Data Início:</label>
              <input
                type="date"
                id="dataInicio"
                name="dataInicio"
                value={searchData.dataInicio}
                onChange={handleChange}
                max={getCurrentDate()}
              />
            </div>

            <div className="form-group">
              <label htmlFor="dataFim">Data Fim:</label>
              <input
                type="date"
                id="dataFim"
                name="dataFim"
                value={searchData.dataFim}
                onChange={handleChange}
                max={getCurrentDate()}
                min={searchData.dataInicio}
              />
            </div>
            
            <div className="date-helpers">
              <button 
                type="button" 
                className="btn btn-helper"
                onClick={() => setSearchData(prev => ({
                  ...prev,
                  dataInicio: getOneMonthAgo(),
                  dataFim: getCurrentDate()
                }))}
              >
                Último mês
              </button>
              <button 
                type="button" 
                className="btn btn-helper"
                onClick={() => setSearchData(prev => ({
                  ...prev,
                  dataInicio: getCurrentDate(),
                  dataFim: getCurrentDate()
                }))}
              >
                Hoje
              </button>
            </div>
          </div>
        )}

        <div className="search-actions">
          <button type="submit" className="btn btn-primary">
            {searchType === "todos" ? "Listar Todos" : "Buscar"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="btn btn-secondary"
          >
            Limpar Filtros
          </button>
        </div>
      </form>
    </div>
  );
};

export default UsuarioSearch;