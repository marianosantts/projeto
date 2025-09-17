package com.consultas.usuarios.service;

import com.consultas.usuarios.dto.UsuarioResponseDTO;
import com.consultas.usuarios.model.Usuario;
import com.consultas.usuarios.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;

    public UsuarioResponseDTO buscarPorId(Long id) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));
        return convertToDTO(usuario);
    }

    public UsuarioResponseDTO buscarPorLogin(String login) {
        Usuario usuario = usuarioRepository.findByLogin(login)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));
        return convertToDTO(usuario);
    }

    public List<UsuarioResponseDTO> buscarPorNomeELogin(String nome, String login) {
        List<Usuario> usuarios;

        if (nome != null && login != null) {
            usuarios = usuarioRepository.findByNomeContainingIgnoreCaseAndLoginContainingIgnoreCase(nome, login);
        } else if (nome != null) {
            usuarios = usuarioRepository.findByNomeContainingIgnoreCase(nome);
        } else if (login != null) {
            usuarios = usuarioRepository.findByLoginContainingIgnoreCase(login);
        } else {
            throw new RuntimeException("Pelo menos um parâmetro (nome ou login) deve ser fornecido");
        }

        return usuarios.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<UsuarioResponseDTO> buscarPorPeriodoDataCadastro(String dataInicio, String dataFim) {
        LocalDateTime inicio = LocalDate.parse(dataInicio, DateTimeFormatter.ofPattern("dd/MM/yyyy"))
                .atStartOfDay();
        LocalDateTime fim = LocalDate.parse(dataFim, DateTimeFormatter.ofPattern("dd/MM/yyyy"))
                .atTime(23, 59, 59);

        return usuarioRepository.findByDtcadastroBetween(inicio, fim)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<UsuarioResponseDTO> buscarTodos() {
        return usuarioRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private UsuarioResponseDTO convertToDTO(Usuario usuario) {
        return new UsuarioResponseDTO(
                usuario.getUsuarioId(),
                usuario.getNome(),
                usuario.getLogin(),
                usuario.getDtcadastro());
    }
}