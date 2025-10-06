package com.backEnd.TiendaReact.controllers.Producto;

import java.io.IOException;
import java.net.http.HttpHeaders;
import java.nio.file.Files;
import java.security.Provider.Service;
import java.util.ArrayList;
import java.util.Map;

import org.hibernate.mapping.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.jersey.JerseyProperties.Servlet;
import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import com.backEnd.TiendaReact.dao.Producto.ProductoDao;
import com.backEnd.TiendaReact.model.Productos.Productos;

import jakarta.servlet.http.HttpServletRequest;


@RestController
@RequestMapping("prdct")
public class appProducto {
  @Autowired
  private ProductoDao prdct;
   
  @GetMapping("/help")
  public String getPru(){
    return "Hola";
  }

  @GetMapping("/{id}")
  public ResponseEntity<?> getByIdPrdct(@PathVariable("id") String id){
    return ResponseEntity.ok(prdct.getPrdctById(id));
  }

  //---------------GET--------------
  @GetMapping("/")
  public ResponseEntity<?> getAllPdct(){
    return ResponseEntity.ok(prdct.getAllPrdct());
  }

  //---------------POST--------------
  @PostMapping("/")
  public ResponseEntity<?> addPrdct(@RequestBody Productos producto){
    return ResponseEntity.ok(prdct.addPrdct(producto));
  }

  @PostMapping("/jer")
  public ResponseEntity<?> pru2(@RequestParam("color") Map<String,Map<String,Map<String,String>>> clr){
    System.out.println(clr);
    return ResponseEntity.ok("");
  }

  //---------------PUT--------------
  @PutMapping("/{id}")
  public ResponseEntity<?> UpdatePrdct(@PathVariable("id") String id,@RequestBody Productos producto){
    return ResponseEntity.ok(prdct.updatePrdct(id,producto));
  }

  //---------------DELETE--------------
  @DeleteMapping("/{id}")
  public ResponseEntity<?> DeletePrdct(@PathVariable String id){
    return ResponseEntity.ok(prdct.deletePrdct(id));
  }

}
