package com.backEnd.TiendaReact.dao.carrito;

import java.util.List;

import com.backEnd.TiendaReact.model.Carrito.Carrito;

public interface CarritoDao {
  List<Carrito> getAllCar();
  Object getCarById(String Id);
  Object addCar(Carrito prdct);
  Object updateCar(String id,Carrito prdct);
  Object deleteCar(String id);
}
