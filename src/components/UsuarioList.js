import React from "react";
import "./UsuarioList.css";

const UsuarioList = ({ usuarios }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString("pt-BR");
  };

  if (!usuarios || usuarios.length === 0) {
    return <div className="no-users">Nenhum usuário encontrado.</div>;
  }

  return (
    <div className="usuario-list">
      <div className="table-info">
        <p>Total de usuários encontrados: <strong>{usuarios.length}</strong></p>
      </div>
      <table className="usuarios-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Login</th>
            <th>Data Cadastro</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario.usuarioId}>
              <td>{usuario.usuarioId}</td>
              <td>{usuario.nome}</td>
              <td>{usuario.login}</td>
              <td>{formatDate(usuario.dtcadastro)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsuarioList;