package com.consultas.usuarios.controller;

import com.consultas.usuarios.dto.UsuarioResponseDTO;
import com.consultas.usuarios.service.UsuarioService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
@RequiredArgsConstructor
public class UsuarioController {

    private final UsuarioService usuarioService;

    @GetMapping("/{id}")
    public ResponseEntity<UsuarioResponseDTO> buscarPorId(@PathVariable Long id) {
        UsuarioResponseDTO response = usuarioService.buscarPorId(id);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/login/{login}")
    public ResponseEntity<UsuarioResponseDTO> buscarPorLogin(@PathVariable String login) {
        UsuarioResponseDTO response = usuarioService.buscarPorLogin(login);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<UsuarioResponseDTO>> buscarTodos() {
        List<UsuarioResponseDTO> response = usuarioService.buscarTodos();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/buscar")
    public ResponseEntity<List<UsuarioResponseDTO>> buscarPorNomeELogin(
            @RequestParam(required = false) String nome,
            @RequestParam(required = false) String login) {
        
        List<UsuarioResponseDTO> response = usuarioService.buscarPorNomeELogin(nome, login);
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/periodo")
    public ResponseEntity<List<UsuarioResponseDTO>> buscarPorPeriodo(
            @RequestParam String dataInicio,
            @RequestParam String dataFim) {
        
        List<UsuarioResponseDTO> response = usuarioService.buscarPorPeriodoDataCadastro(dataInicio, dataFim);
        return ResponseEntity.ok(response);
    }

}