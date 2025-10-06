package com.backEnd.TiendaReact.controllers.Usuario;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backEnd.TiendaReact.dao.usuarios.UsuDao;
import com.backEnd.TiendaReact.model.Usuarios.Usuarios;


@RestController
@RequestMapping("usuario")
public class appUsuario {

  @Autowired
  private UsuDao usr;

  //---------------GET--------------
  @GetMapping("/")
  public ResponseEntity<?> getAllPdct(){
    return ResponseEntity.ok(usr.getAllUsr());
  }

  //---------------POST--------------
  @PostMapping("/")
  public ResponseEntity<?> addPrdct(@RequestBody Usuarios usuario){
    return ResponseEntity.ok(usr.addUsr(usuario));
  }

  //---------------POST--------------
  @PutMapping("/")
  public ResponseEntity<?> UpdatePrdct(@RequestBody Usuarios usuario){
    return ResponseEntity.ok(usr.updateUsr(usuario.getIdUsuario(),usuario));
  }

  //---------------DELETE--------------
  @DeleteMapping("/{id}")
  public ResponseEntity<?> DeletePrdct(@PathVariable String id){
    return ResponseEntity.ok(usr.deleteUsr(id));
  }

}
