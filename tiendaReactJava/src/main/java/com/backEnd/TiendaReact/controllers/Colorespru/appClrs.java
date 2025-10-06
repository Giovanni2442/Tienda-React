package com.backEnd.TiendaReact.controllers.Colorespru;

import java.lang.reflect.Array;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.Map.Entry;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backEnd.TiendaReact.model.Productos.Productos;
import com.backEnd.TiendaReact.repository.Productos.RepoProduct;
import com.backEnd.TiendaReact.repository.Usuarios.RepoUsu;


@RestController
@RequestMapping("Clrs")
public class appClrs {

  @Autowired
  private RepoProduct db;
  @Autowired
  private RepoUsu dbclr;
  

  @PostMapping("/mapPru")
  //public ResponseEntity<?> Pru3(@RequestBody Map<String,Map<String,Map<String,String>>> pp ){
  public ResponseEntity<?> Pru3(@RequestBody Productos prdct){
    System.out.println(prdct); 

    //prdct.getColor()
    //.entrySet()
    //.forEach(clr ->
    //  System.out.println(clr)
    //);
    
      /*
      jer.stream().forEach(objClr ->
        objClr.getValue()
          .entrySet()
          .forEach(clr ->
            System.out.println(clr)
            //mdlClr.setColor(clr.getKey())
            
            f.getValue().forEach((clvImg,mpInt) ->  //IMAGENES
            //je.put(clvImg, mpInt)
              System.out.println("-->"+clvImg + " : " + mpInt)
            )
          )
      ); */

    return ResponseEntity.ok("Sinch0");
  }
}
