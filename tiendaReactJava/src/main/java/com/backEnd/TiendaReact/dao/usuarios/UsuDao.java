package com.backEnd.TiendaReact.dao.usuarios;

import java.util.List;

import com.backEnd.TiendaReact.model.Usuarios.Usuarios;

public interface UsuDao {
  List<Usuarios> getAllUsr();
  Object getUsrById(String Id);
  Object addUsr(Usuarios prdct);
  Object updateUsr(String id,Usuarios prdct);
  Object deleteUsr(String id);  
}
