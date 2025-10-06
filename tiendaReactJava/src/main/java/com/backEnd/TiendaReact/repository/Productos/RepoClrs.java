package com.backEnd.TiendaReact.repository.Productos;

import org.springframework.data.jpa.repository.JpaRepository;
import com.backEnd.TiendaReact.model.Productos.Colores;

public interface RepoClrs extends JpaRepository<Colores,String>{
}
