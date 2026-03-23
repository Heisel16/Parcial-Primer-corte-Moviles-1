package com.example.demo.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.ModelUsuario;


@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/usuarios")

public class ControllerUsuario {
    private List<ModelUsuario> usuarios = new ArrayList<>();
    private int contador = 3;

    public ControllerUsuario() {
        usuarios.add(new ModelUsuario(1, "Juan", "juan@gmail.com", "123456789", 25));
        usuarios.add(new ModelUsuario(2, "Maria", "maria@gmail.com", "987654321", 30));
    }

    @GetMapping
    public List<ModelUsuario> getUsuarios() {
        return usuarios;
    }

    @GetMapping("/{id}")
    public ModelUsuario getUsuarioById(@PathVariable int id) {
        return usuarios.stream()
                .filter(usuario -> usuario.getId() == id)
                .findFirst()
                .orElse(null);
    }

    @PutMapping("/{id}")
    public ModelUsuario updateUsuario(@PathVariable String id, @RequestBody ModelUsuario datos) {
        ModelUsuario user= usuarios.stream()
                .filter(u -> u.getId() == Integer.parseInt(id))
                .findFirst()
                .orElse(null);
                if (user != null) {
            user.setNombre(datos.getNombre());
            user.setEmail(datos.getEmail());
            user.setTelefono(datos.getTelefono());
            user.setEdad(datos.getEdad());
        }
        
        return user;
    }

    @PostMapping
    public ModelUsuario addUsuario(@RequestBody ModelUsuario usuario) {
        usuario.setId(contador++);
        usuarios.add(usuario);
        return usuario;
    }

    @DeleteMapping("/{id}")
    public void deleteUsuario(@PathVariable int id) {
        usuarios.removeIf(usuario -> usuario.getId() == id);
    }
}
