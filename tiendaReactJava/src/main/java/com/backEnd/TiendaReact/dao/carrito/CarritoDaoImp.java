package com.backEnd.TiendaReact.dao.carrito;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.backEnd.TiendaReact.model.Carrito.Carrito;
import com.backEnd.TiendaReact.repository.carrito.RepoCarrito;

@Service
public class CarritoDaoImp implements CarritoDao {
  Map<String,String> res = new HashMap<>();

  @Autowired
  private RepoCarrito db;

  //-------------------------GET---------------

  @Override
  public List<Carrito> getAllCar() {
    return db.findAll();
  }

  @Override
  public Object getCarById(String Id) {
    Optional<Carrito> existeCar = db.findById(Id);

    if(!existeCar.isPresent()){
      res.put("msg", "El producto no existe!");
      res.put("status", "failed");
      return res;
    }
    return db.findById(Id); //COMPLETAR
  }

  @Override
  public Object addCar(Carrito car) {
    Optional<Carrito> existeCar = db.findById(car.getIdCarrito());
    try {
      if(existeCar.isPresent()){
        res.put("msg", "Ya existe!");
        res.put("status", "failed");
        return res;
       }
       //result.put("msg", "GUARDADO!");
       //result.put("status", "SUCCESS");
       db.save(car);
    } catch (Exception e) {
      res.put("msg", "No se guardo!"+e.getMessage());
      res.put("status", "failed");
      return res;
    }
    return car;
  }

  @Override
  public Object updateCar(String id, Carrito car) {
    Optional<Carrito> existeCar = db.findById(id);
    try {
      if(!existeCar.isPresent()){
        res.put("msg", "El producto no existe!");
        res.put("status", "failed");
        return res;
       }
       db.save(car);
    } catch (Exception e) {
      res.put("msg", "No se guardo!"+e.getMessage());
      res.put("status", "failed");
      return res;
    }
    return car;
  }

  @Override
  public Object deleteCar(String id) {
    Optional<Carrito> existeUsr = db.findById(id);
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
