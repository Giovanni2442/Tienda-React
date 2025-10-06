package com.backEnd.TiendaReact.dao.UsuarioInvent;

import java.util.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.SpringVersion;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.backEnd.TiendaReact.model.UsuarioInventario.UsuarioInventario;
import com.backEnd.TiendaReact.repository.UsuarioInventario.RepoUsuInv;

@Service
public class UsuInvntDaoImp implements UsuInvntDao {
  Map<String,String> res = new HashMap<>();
  
  @Autowired
  private RepoUsuInv db;                          //REPOSITORIO DE USUARIOS
  @Autowired
  private PasswordEncoder passwordEncoder;

  @Override
  public Object vrfUsrInvByLogin(Map<String,String> login) {
     Optional<UsuarioInventario> isLogin = db.findByEmail(login.get("email"));
    
     if(isLogin.isPresent()){
        //VERFICA SI LA CONTRASEÑA DEL LOGIN COINCIDE CON LA INCRIOTADA DE LA BD
        if(passwordEncoder.matches(login.get("password"), isLogin.get().getPassword())){
          System.out.println("Coincide!");
          res.put("msg", "Coincide!");
          res.put("status", "success");
          return res;
        }

        res.put("msg", "Contrasela Incorrecta!");
        res.put("status", "failed");
        return res;        
     }

      res.put("msg", "El correo no existe!");
      res.put("status", "failed");
      return res;
  }

  //-------------------- GETALL ------------------
  @Override
  public List<UsuarioInventario> getAllUsuInv() {
    return db.findAll();
  }

  //-------------------- GETbyID ------------------
  @Override
  public Object getUsrInvById(String Id) {
    Optional<UsuarioInventario> existeUsrInv = db.findById(Id);

    if(!existeUsrInv.isPresent()){
      res.put("msg", "El usuario no existe!");
      res.put("status", "failed");
      return res;
    }
    return db.findById(Id); //COMPLETAR
  }

  //-------------------- ADD ------------------
  @Override
  public Object addUsrInv(UsuarioInventario usuInv) {
    Optional<UsuarioInventario> existeUsrInv = db.findById(usuInv.getIdUsuInv());
    // ENCRIPTAR PASSWORD
    String encoderPassword = passwordEncoder.encode(usuInv.getPassword());

    try {
      if(existeUsrInv.isPresent()){
        res.put("msg", "Ya existe!");
        res.put("status", "failed");
        return res;
       }

        usuInv.setPassword(encoderPassword);
        // System.out.println(usuInv);
        res.put("msg", "GUARDADO!");
        res.put("status", "SUCCESS");
        db.save(usuInv);
       return res;
    } catch (Exception e) {
      res.put("msg", "No se guardo!"+e.getMessage());
      res.put("status", "failed");
      return res;
    }
    
  }

  //-------------------- UPDATE ------------------
  @Override
  public Object updateUsrInv(String id, UsuarioInventario usuInv) {
    return db.findById(id)
      .map(usrInvUpdt -> {
        usrInvUpdt.setNombre(usuInv.getNombre());
        usrInvUpdt.setApellidos(usuInv.getApellidos());
        usrInvUpdt.setSexo(usuInv.getSexo());
        usrInvUpdt.setTelefono(usuInv.getTelefono());        
        usrInvUpdt.setEmail(usuInv.getEmail());
        usrInvUpdt.setPassword(usuInv.getPassword());
        usrInvUpdt.setRol(usuInv.getRol());
        usrInvUpdt.setRegistro(usuInv.getRegistro());
        db.save(usrInvUpdt);
        
        res.put("msg", "ACTUALIZADO");
        res.put("status", "SUCCESS");
        
        return res;
      }).orElseGet(() -> {
        res.put("msg", "El producto no existe!");
        res.put("status", "failed");
        return res;
      });
  }

  //-------------------- DELETE ------------------
  @Override
  public Object deleteUsrInv(String id) {
    Optional<UsuarioInventario> existeUsrInv = db.findById(id);
    if(!existeUsrInv.isPresent()){
      res.put("msg", "El producto no existe!");
      res.put("status", "failed");
      return res;
    } 
      res.put("msg", "Producto eliminado!");
      res.put("status", "success");
      db.deleteById(id);
      return res;    
  }

  

}
