import React, { useState, useEffect } from "react";
import "./UsuarioForm.css";

const UsuarioForm = ({ usuario, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    nome: "",
    login: "",
    senha: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (usuario) {
      setFormData({
        nome: usuario.nome || "",
        login: usuario.login || "",
        senha: "",
      });
    } else {
      setFormData({
        nome: "",
        login: "",
        senha: "",
      });
    }
  }, [usuario]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.nome.trim()) {
      newErrors.nome = "Nome é obrigatório";
    }

    if (!formData.login.trim()) {
      newErrors.login = "Login é obrigatório";
    }

    if (!formData.senha.trim()) {
      newErrors.senha = "Senha é obrigatória";
    } else if (formData.senha.length < 6) {
      newErrors.senha = "Senha deve ter pelo menos 6 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
      if (!usuario) {
        setFormData({ nome: "", login: "", senha: "" });
      }
    }
  };

  const handleCancel = () => {
    setFormData({ nome: "", login: "", senha: "" });
    setErrors({});
    if (onCancel) onCancel();
  };

  return (
    <form onSubmit={handleSubmit} className="usuario-form">
      <div className="form-group">
        <label htmlFor="nome">Nome:</label>
        <input
          type="text"
          id="nome"
          name="nome"
          value={formData.nome}
          onChange={handleChange}
          className={errors.nome ? "error" : ""}
        />
        {errors.nome && <span className="error-text">{errors.nome}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="login">Login:</label>
        <input
          type="text"
          id="login"
          name="login"
          value={formData.login}
          onChange={handleChange}
          className={errors.login ? "error" : ""}
        />
        {errors.login && <span className="error-text">{errors.login}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="senha">Senha:</label>
        <input
          type="password"
          id="senha"
          name="senha"
          value={formData.senha}
          onChange={handleChange}
          className={errors.senha ? "error" : ""}
          placeholder={usuario ? "Digite nova senha" : "Digite a senha"}
        />
        {errors.senha && <span className="error-text">{errors.senha}</span>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {usuario ? "Atualizar" : "Cadastrar"}
        </button>
        {usuario && (
          <button
            type="button"
            onClick={handleCancel}
            className="btn btn-secondary"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default UsuarioForm;
