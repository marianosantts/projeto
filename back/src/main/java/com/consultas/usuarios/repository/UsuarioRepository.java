package com.consultas.usuarios.repository;

import com.consultas.usuarios.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    List<Usuario> findByNomeContainingIgnoreCaseAndLoginContainingIgnoreCase(String nome, String login);
    
    List<Usuario> findByNomeContainingIgnoreCase(String nome);
    
    List<Usuario> findByLoginContainingIgnoreCase(String login);
    
    List<Usuario> findByDtcadastroBetween(LocalDateTime dataInicio, LocalDateTime dataFim);
    
    Optional<Usuario> findByLogin(String login);
    
    boolean existsByLogin(String login);
}