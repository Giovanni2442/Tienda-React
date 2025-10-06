package com.backEnd.TiendaReact.dao.Producto;
import java.util.List;

import org.springframework.core.io.Resource;
import com.backEnd.TiendaReact.model.Productos.Productos;

public interface ProductoDao {
  List<Productos> getAllPrdct();
  Object getPrdctById(String Id);
  Object addPrdct(Productos prdct);
  Object updatePrdct(String id,Productos prdct);
  Object deletePrdct(String id);
  Resource pru(String filname);
}
