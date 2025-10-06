package com.backEnd.TiendaReact.repository.Productos;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backEnd.TiendaReact.model.Productos.Productos;

public interface RepoProduct extends JpaRepository<Productos,String> { 
}