package com.backEnd.TiendaReact.controllers.UsuarioInventario;

import java.util.Map;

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

import com.backEnd.TiendaReact.dao.UsuarioInvent.UsuInvntDao;
import com.backEnd.TiendaReact.model.UsuarioInventario.UsuarioInventario;


@RestController
@RequestMapping("usuInvent")
public class appUsuarioInventario {
  @Autowired
  private UsuInvntDao usrInv;

   // --------------- VERIFICAR LOGIN -------------- 
   @PostMapping("/vrfLogin") 
   public ResponseEntity<?> vrfUsrInvByLogin(@RequestBody Map<String,String> login){    
    // usrInv.vrfUsrInvByLogin(login);
    return ResponseEntity.ok(usrInv.vrfUsrInvByLogin(login));
   }

  // --------------- GET -------------- 
  @GetMapping("/") 
  public ResponseEntity<?> getAllUsrInv(){
    return ResponseEntity.ok(usrInv.getAllUsuInv());
  }

  // --------------- GETbyId -------------- 
  @GetMapping("/{id}") 
  public ResponseEntity<?> getUsrInvById(@PathVariable("id") String id){
    return ResponseEntity.ok(usrInv.getUsrInvById(id));
  }
 
  // --------------- POST -------------- 
  @PostMapping("/")
  public ResponseEntity<?> addUsrInv(@RequestBody UsuarioInventario usrInvent){
    return ResponseEntity.ok(usrInv.addUsrInv(usrInvent));
  }

  // --------------- PUT -------------- 
  @PutMapping("/{id}")
  public ResponseEntity<?> updateUsrInv(@PathVariable("id") String id,@RequestBody UsuarioInventario usrInvent){
    return ResponseEntity.ok(usrInv.updateUsrInv(id,usrInvent));
  }

  // --------------- DELETE -------------- 
  @DeleteMapping("/{id}")
  public ResponseEntity<?> deleteUsrInv(@PathVariable String id){
    return ResponseEntity.ok(usrInv.deleteUsrInv(id));
  }

}
