package com.backEnd.TiendaReact.repository.UsuarioInventario;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backEnd.TiendaReact.model.UsuarioInventario.UsuarioInventario;

public interface RepoUsuInv extends JpaRepository<UsuarioInventario,String>{
  //METODO JPA PARA ENCONTRAR EL 'email' DE UN USUARIO
  // NOTA : EL 'findBy<campo>' ES LO IMPORTA PARA BUSCAR POR EL ATRIBUTO NO LA VARIABLE
  Optional<UsuarioInventario> findByEmail(String email);

}
