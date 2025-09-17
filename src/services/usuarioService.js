const API_BASE_URL = "http://localhost:8080/api/usuarios";

class UsuarioService {
  async request(url, options = {}) {
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.message || `HTTP error! status: ${response.status}`
        );
      }

      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        return await response.json();
      }

      return null;
    } catch (error) {
      throw new Error(error.message || "Erro de comunicação com o servidor");
    }
  }

  async buscarTodos() {
    return this.request(API_BASE_URL);
  }

  async buscarPorId(id) {
    return this.request(`${API_BASE_URL}/${id}`);
  }

  async buscarPorLogin(login) {
    return this.request(`${API_BASE_URL}/login/${login}`);
  }

  async buscarPorNomeELogin(nome, login) {
    const params = new URLSearchParams();
    if (nome) params.append("nome", nome);
    if (login) params.append("login", login);

    return this.request(`${API_BASE_URL}/buscar?${params.toString()}`);
  }

  async buscarPorPeriodo(dataInicio, dataFim) {
    const params = new URLSearchParams({
      dataInicio,
      dataFim,
    });

    return this.request(`${API_BASE_URL}/periodo?${params.toString()}`);
  }
}

export const usuarioService = new UsuarioService();