package com.backEnd.TiendaReact.dao.usuarios;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.backEnd.TiendaReact.model.Usuarios.Usuarios;
import com.backEnd.TiendaReact.repository.Usuarios.RepoUsu;

@Service
public class UsuDaoImp implements UsuDao {
  Map<String,String> res = new HashMap<>();
  
  @Autowired
  private RepoUsu db;

  //-------------------------GET---------------
  @Override
  public List<Usuarios> getAllUsr() {
    return db.findAll();
  }

  @Override
  public Object getUsrById(String Id) {
    Optional<Usuarios> existePrdct = db.findById(Id);

    if(!existePrdct.isPresent()){
      res.put("msg", "El producto no existe!");
      res.put("status", "failed");
      return res;
    }
    return db.findById(Id); //COMPLETAR
  }

  //---------------------POST------------------
  @Override
  public Object addUsr(Usuarios usr) {
    Optional<Usuarios> existeUsr = db.findById(usr.getIdUsuario());
    try {
      if(existeUsr.isPresent()){
        res.put("msg", "Ya existe!");
        res.put("status", "failed");
        return res;
       }
       //result.put("msg", "GUARDADO!");
       //result.put("status", "SUCCESS");
       db.save(usr);
    } catch (Exception e) {
      res.put("msg", "No se guardo!"+e.getMessage());
      res.put("status", "failed");
      return res;
    }
    return usr;
  }

  //---------------------PUT--------------------
  @Override
  public Object updateUsr(String id, Usuarios usr) {
    Optional<Usuarios> existeUsr = db.findById(id);
    try {
      if(!existeUsr.isPresent()){
        res.put("msg", "El producto no existe!");
        res.put("status", "failed");
        return res;
       }
       db.save(usr);
    } catch (Exception e) {
      res.put("msg", "No se guardo!"+e.getMessage());
      res.put("status", "failed");
      return res;
    }
    return usr;
  }

  //--------------------DELETE------------------
  @Override
  public Object deleteUsr(String id) {
    Optional<Usuarios> existeUsr = db.findById(id);
    if(!existeUsr.isPresent()){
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
