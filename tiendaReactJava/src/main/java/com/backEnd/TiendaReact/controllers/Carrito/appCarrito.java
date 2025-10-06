package com.backEnd.TiendaReact.controllers.Carrito;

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

import com.backEnd.TiendaReact.dao.carrito.CarritoDao;
import com.backEnd.TiendaReact.model.Carrito.Carrito;

@RestController
@RequestMapping("carrito")
public class appCarrito {
  @Autowired
  private CarritoDao car;

  //---------------GET--------------
  @GetMapping("/")
  public ResponseEntity<?> getAllCar(){
    return ResponseEntity.ok(car.getAllCar());
  }

  //---------------POST--------------
  @PostMapping("/")
  public ResponseEntity<?> addCar(@RequestBody Carrito carrito){
    return ResponseEntity.ok(car.addCar(carrito));
  }

  //---------------POST--------------
  @PutMapping("/")
  public ResponseEntity<?> UpdateCar(@RequestBody Carrito carrito){
    return ResponseEntity.ok(car.updateCar(carrito.getIdCarrito(),carrito));
  }

  //---------------DELETE--------------
  @DeleteMapping("/{id}")
  public ResponseEntity<?> DeleteCar(@PathVariable String id){
    return ResponseEntity.ok(car.deleteCar(id));
  }
}
