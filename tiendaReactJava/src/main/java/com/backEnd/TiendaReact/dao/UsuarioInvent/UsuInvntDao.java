package com.backEnd.TiendaReact.dao.UsuarioInvent;

import java.util.List;
import java.util.Map;

import com.backEnd.TiendaReact.model.UsuarioInventario.UsuarioInventario;

public interface UsuInvntDao {
  List<UsuarioInventario> getAllUsuInv();
  Object vrfUsrInvByLogin(Map<String,String> login);
  Object getUsrInvById(String Id);
  Object addUsrInv(UsuarioInventario usuInv);
  Object updateUsrInv(String id,UsuarioInventario usuInv);
  Object deleteUsrInv(String id);
}
