package com.consultas.usuarios.config;

import com.consultas.usuarios.model.Usuario;
import com.consultas.usuarios.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UsuarioRepository usuarioRepository;

    @Override
    public void run(String... args) throws Exception {
        if (usuarioRepository.count() == 0) {
            criarUsuariosExemplo();
        }
    }

    private void criarUsuariosExemplo() {
        try {
            Usuario[] usuarios = {
                new Usuario(null, "João Silva", "joao.silva", "123456", 
                           LocalDateTime.of(2021, 10, 15, 10, 0)),
                new Usuario(null, "Maria Santos", "maria.santos", "123456", 
                           LocalDateTime.of(2022, 5, 20, 14, 30)),
                new Usuario(null, "Pedro Oliveira", "pedro.oliveira", "123456", 
                           LocalDateTime.of(2023, 8, 10, 9, 15)),
                new Usuario(null, "Ana Costa", "ana.costa", "123456", 
                           LocalDateTime.of(2024, 2, 5, 16, 45)),
                new Usuario(null, "Carlos Ferreira", "carlos.ferreira", "123456", 
                           LocalDateTime.of(2024, 11, 1, 11, 20)),    
            };

            for (Usuario usuario : usuarios) {
                usuarioRepository.save(usuario);
            }
            
            System.out.println("Dados de exemplo criados com sucesso!");
            System.out.println("Total de usuários: " + usuarioRepository.count());
        } catch (Exception e) {
            System.err.println("Erro ao criar dados de exemplo: " + e.getMessage());
        }
    }
}