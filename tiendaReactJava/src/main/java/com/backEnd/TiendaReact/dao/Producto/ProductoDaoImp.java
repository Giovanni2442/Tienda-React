package com.backEnd.TiendaReact.dao.Producto;

import java.util.*;
import org.springframework.core.io.Resource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


import com.backEnd.TiendaReact.repository.Productos.RepoProduct;
import com.backEnd.TiendaReact.model.Productos.Productos;

//@Transactional
@Service
public class ProductoDaoImp implements ProductoDao{
  Map<String,String> res = new HashMap<>();

  @Autowired
  private RepoProduct db;
  
  //-------------------------GET---------------
  @Override
  public List<Productos> getAllPrdct() {
    return db.findAll();
  }
  //    --  json  --
  @Override
  public Object getPrdctById(String Id) {

    Optional<Productos> existePrdct = db.findById(Id);

    if(!existePrdct.isPresent()){
      res.put("msg", "El producto no existe!");
      res.put("status", "failed");
      return res;
    }
    return db.findById(Id); //COMPLETAR
  }

  //---------------------POST------------------
  @Override
  public Object addPrdct(Productos prdct) {
    Optional<Productos> existePrdct = db.findById(prdct.getIdProducto());
    try {
      if(existePrdct.isPresent()){
        res.put("msg", "Ya existe!");
        res.put("status", "failed");
        return res;
       }
       res.put("msg", "GUARDADO!");
       res.put("status", "SUCCESS");
       db.save(prdct);
       return res;
    } catch (Exception e) {
      res.put("msg", "No se guardo!"+e.getMessage());
      res.put("status", "failed");
      return res;
    }
    //return prdct.getCarac().getCategoria();
  }

  //---------------------PUT--------------------
  @Override
  public Object updatePrdct(String id, Productos prdct) {
    //System.out.println("Actualizar!!");
    return db.findById(id)                          //VERIFICA SI EXISTE EL ID PARA PROCEDER CON EL MAPEO
      .map(prdctUpdt -> {                           //MAPEA LOS ELEMENTOS DEL MODELO 'PRODUCTOS'
        prdctUpdt.setNombre(prdct.getNombre());     //INGRESA UN NUEVO PRODUCTO Y LO SETEA CON LOS NUEVO ELEMENTOS
        prdctUpdt.setPrecio(prdct.getPrecio());
        prdctUpdt.setStockTotal(prdct.getStockTotal());
        prdctUpdt.setColor(prdct.getColor());
        prdctUpdt.setCarac(prdct.getCarac());
        
        db.save(prdctUpdt);       //ACTUALIZA EL NUEVO

        res.put("msg", "ACTUALIZADO");
        res.put("status", "SUCCESS");
        return res;
      }).orElseGet(() -> {
        res.put("msg", "El producto no existe!");
        res.put("status", "failed");
        return res;
      });//*/
    
  }
  //--------------------DELETE------------------
  @Override
  public Object deletePrdct(String id) {
    Optional<Productos> existePrdct = db.findById(id);
    if(!existePrdct.isPresent()){
      res.put("msg", "El producto no existe!");
      res.put("status", "failed");
      return res;
    } 
      res.put("msg", "Producto eliminado!");
      res.put("status", "success");
      db.deleteById(id);
      return res;
  }

  //-------------------SUBIR ARCHIVOS-------------------
  @Override
  public Resource pru(String filname) {
    // TODO Auto-generated method stub
    throw new UnsupportedOperationException("Unimplemented method 'pru'");
  }
}
