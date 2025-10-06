package com.backEnd.TiendaReact.controllers.Files;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import com.backEnd.TiendaReact.dao.Files.filesDao;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("files")
public class appFiles {

  @Autowired
  private HttpServletRequest request;

  @Autowired
  private filesDao fls;
  
  // --- GET ---
  @PostMapping("/pru")
  public ResponseEntity<?> Pru(@RequestParam("file") MultipartFile[] file, @RequestParam Map<String,String> params){
    try {
      System.out.println(params);
    } catch (Exception e) {
      System.out.println("pedote"+e);
    }
    
    //System.out.println(file.getOriginalFilename());
    return ResponseEntity.ok(Map.of("Params", params, "File", file));
  }
  Map<String,String> response = new HashMap<>();

  // --- AGREGAR ARCHICOS --- //
  @PostMapping("/addFile")
  public ResponseEntity<?> addFile(
    @RequestParam("id") String idPrct,                //ESPERA UN PARAMETRO DE 'id' de tipo String
    @RequestParam("files") MultipartFile[] files,     //ESPERA UN ARREGLO 'files' DE TIPO MultiPartFile
    @RequestParam("colors") String[] clrs,            //ESPERA UN ARREGLO DE TIPO 'colors'
    @RequestParam("imgId") String[] imgId             //ESPERA UN ARREFLO DE TIPO 'imgId'
  ){

    ArrayList<String> imgUrl = new ArrayList<>();     //LISTA DE URL FINAL HA RETORNAR
    ArrayList<String> paths = new ArrayList<>();      //LISTA DEL PATH DE ALMACENAMIENTO DE CADA IMAGEN

    paths = fls.addFile(idPrct,files,clrs,imgId);         //COLECCIÓN DE PATH´S DONDE SE UBICAN LAS IMAGENES ALMACENADAS
    System.out.println(paths);
   
    for (String i : paths) {                          //RECORRE EL CONJUNTO DE PATH'S PARA AGREGAR LA EXTENCIÓN DEL HOST
      String host = request
      .getRequestURL()
      .toString()
      .replace(request.getRequestURL(), "");    //OBTIENE LA URL DEL HOST DE LA API
      String url = ServletUriComponentsBuilder
      .fromHttpUrl(host)
      .path("src/modules/crudProductos/mediafiles/")
      .path(i)
      .toUriString();

      imgUrl.add(url);    //ALMACENA LAS URL EN UN ARREGLO
    }
    //RETORNA LA RUTA EXACTA PARA CADA IMAGEN ALMACENADA
    return ResponseEntity.ok(Map.of("imgUrl",imgUrl));    
  }
  
  // --- ACTUALIZAR FICHEROS --- //
  @PutMapping("/updtFile/{id}")
  public ResponseEntity<?> updtFile(
    @PathVariable("id") String id,
    @RequestBody Map<String,Object> flsPr
  ){
    fls.updtFile(id,flsPr);
    return ResponseEntity.ok(Map.of("msg","ACTUALIZADO!"));
  }

  @DeleteMapping("/dltFile/{id}")
  public ResponseEntity<?> dltFile( @PathVariable("id") String id){
    fls.dltFile(id);
    return ResponseEntity.ok(Map.of("msg","ELIMINADO!"));
  }
  

}
