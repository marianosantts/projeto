package com.consultas.usuarios.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UsuarioResponseDTO {
    
    private Long usuarioId;
    private String nome;
    private String login;
    private LocalDateTime dtcadastro;
}