package com.backEnd.TiendaReact.repository.carrito;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backEnd.TiendaReact.model.Carrito.Carrito;

public interface RepoCarrito extends JpaRepository<Carrito,String> {
  
}