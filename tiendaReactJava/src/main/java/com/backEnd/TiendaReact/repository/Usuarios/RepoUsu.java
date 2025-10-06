package com.backEnd.TiendaReact.repository.Usuarios;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backEnd.TiendaReact.model.Usuarios.Usuarios;

public interface RepoUsu extends JpaRepository<Usuarios,String>{
}