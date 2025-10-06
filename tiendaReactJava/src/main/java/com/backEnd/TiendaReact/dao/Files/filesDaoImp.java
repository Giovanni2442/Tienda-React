package com.backEnd.TiendaReact.dao.Files;

import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.lang.reflect.Array;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.security.KeyStore.Entry;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Stream;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;


import jakarta.annotation.PostConstruct;

@Service
public class filesDaoImp implements filesDao{
  
  @Value("${media.location}")       //ACCEDE A LA CARPETA RAIZ CREADA EN PROPERTIES
  private String mediaLocation;     //OBTIENE LA RUTA DE LA CARPETA RAIZ DE LOS FILES
  private Path rootLocation;        //ALMACENARA LA RUTA RAIZ DE LA CARPETA

  @Override
  @PostConstruct
  public void init() throws IOException {      //METODO QUE INICIALIZA LA CARPETA DE ARCHIVOS
    rootLocation = Paths.get(mediaLocation);     //TOMA LA CARPETA DEL PROPERTIES
    Files.createDirectories(rootLocation);      //CREA EL DIRECTORIO SELECCIÓNADO
    //Files.delete(rootLocation);
    System.out.println("-->"+rootLocation);
  }

  // --- AGREGAR ARCHIVOS Y CREAR LAS RUTAS --- 
  @Override
  public ArrayList<String> addFile(
    String idPrdct,             //ID DEL PRODUCTO
    MultipartFile[] mltfile,    //COLECCIÓN DE ARCHIVOS
    String[] clrs,              //COLECCIÓN DE COLORES
    String[] imgId              //COLECCIÓN DE IMAGENES
  ) {

    ArrayList<String> urlImg = new ArrayList<>();
    String url = "";

    // ---- INTENTA CREAR Y GUARDAR EL ARCHIVO DE SU SUBCARPETAS ----
    try {
      //RENOMBRAR LA CARPETA RAIZ CON EL ID DEL PRODUCTO
      rootLocation = Paths.get(mediaLocation+"/"+idPrdct);
      if(Files.exists(rootLocation) != true){                       //VARIFICA SI LA CARPETA YA EXISTE
        Files.createDirectories(rootLocation);                      //CREA EL NUEVO DIRECTORIO CON EL ID DEL PRODUCTO
      }

      for (int i = 0; i < clrs.length; i++) {                        //RECORRE LA LISTA DE COLORES 
        String fileName = mltfile[i].getOriginalFilename();          //ACCEDER AL NOMBRE DE CADA ARCHIVO
        Path dstnClr = rootLocation.resolve(Paths.get(clrs[i]));     //RENOBRAR LA CARPETA RAIZ CON EL COLOR Y EL ARCHIVO
        Files.createDirectories(dstnClr);                            //CREAR EL NUEVO DIRECTORIO
      
        Path dstnFile = dstnClr.resolve(Paths.get(fileName))
          .normalize().toAbsolutePath();
        try(InputStream inptStrm = mltfile[i].getInputStream()){     //VERIFICA SI YA EXISTE EL ARCHIVO EN LA CARPETA
          Files.copy(inptStrm,dstnFile,StandardCopyOption.REPLACE_EXISTING);
          url = idPrdct+"/"+clrs[i]+"/"+fileName;
          urlImg.add(url);
          
        }
      }
      return urlImg;

    } catch (Exception e) {
      throw new RuntimeException("Fallo al guardar el archivo"+e);
    }
  }

  // --- ACTUALIZAR FICHEROS ---
  @Override
  public void updtFile(
    String id,
    Map<String,Object> jsonPrdctImgs        //IMAGENES DEL PRODUCTO
  ){


    Path rootId = Paths.get(mediaLocation+"/"+id);                            //ACCEDER A LA CARPETA DEL BACK-END DEL PRODUCTO
    
    try(Stream<Path> flsBack = Files.list(rootId)) {
      flsBack.forEach(clrPath -> {                                                    //RECORRE EL NUMERO DE COLORES QUE HAY EN EL BACK
                
        Path rootClrs = rootId.resolve(clrPath.getFileName());                        //AGREGA A LA RUTA EL COLOR
        //RECORRE JSON DEL FORND-END
        jsonPrdctImgs.forEach((key, value) -> {
          Map<String,List<String>> ObjImgs = (Map<String,List<String>>) value;  //Realiza el casting
          /**** --- ELIMINAR CARPETAS COMPLETAS --- ****/
          
          //System.out.println("- 2 -> : "+ObjImgs);
          boolean existClr = ObjImgs.keySet().contains(clrPath.getFileName().toString());   //COMPRUEBA SI EL COLOR DEL FROND EXISTE EN EL BACK
          ///* 
          if(existClr){
            //        --- COINCIDENCIAS CON IMAGENES ---
            try(Stream<Path> clrs = Files.list(rootClrs)){                      //ACCEDER A LA CARPETA DEL COLOR EN EL BACK-END
              clrs.forEach(cl ->{                 //RECORRE LOS ARCHIVOS DE CADA COLOR 
                ObjImgs.forEach((l,h) -> {
                  if(l.equals(clrPath.getFileName().toString())){           //ES IGUAL AL COLOR
                    if(!h.contains(cl.getFileName().toString())){      //ELIMINA EL ARCHIVO SI NO SE ENCUENTRA EN EL BACK-END
                      try {

                        Files.delete(cl);
                        System.out.println("ARCHIVO ELIMINADO : "+cl.getFileName().toString() + " : " + h);
                      }
                      catch (IOException e) { e.printStackTrace(); }
                    }
                  }
                });
              });
              
            } catch (Exception e) { System.out.println(e); }
            //return;
            
          }else{
            //ELIMINA LA CARPETA QUE NO SE ENCUENTRE
            //EN EL FROND-END PERO SI EN EL BACK-END
            System.out.println("--DELETE->"+clrPath.getFileName().toString());
            try(Stream<Path> dltCarpeta = Files.walk(clrPath)) {      //RECORRE LOS CARPETAS, SUBCARPETAS Y ARCHIVOS DEL PATH
              dltCarpeta.sorted(Comparator.reverseOrder())      //OREDENA PRIEMRO ARCHIVOS Y LUEGO CARPETAS
                 .forEach(path -> {                             //RECORRE LOS ARCHIVOS
                     try {
                         Files.deleteIfExists(path);            //LO ELIMINA SI EXISTE
                     } catch (IOException e) {
                         e.printStackTrace();
                     }
                 });
              //System.out.println("Carpeta eliminada correctamente.");
            } catch (Exception e) {
              System.out.println("Error : "+e);
            }
            //return;
          }//*/
        }
      );
    });
    } catch (IOException e) {
      System.out.println("Error al obtener datos : "+e);
      e.printStackTrace();
    }    
  }

  @Override
  public void dltFile( String id ){
    Path rootId = Paths.get(mediaLocation+"/"+id);
    //RECORRE LA CARPETA HA ELIMINAR
    try(Stream<Path> flsPrdctDlt = Files.list(rootId)) {
      flsPrdctDlt.forEach(i -> {
        
        Path rootClr = Paths.get(rootId+"/"+i.getFileName().toString());
        try(Stream<Path> imgsPrdct = Files.walk((rootClr))) {       //EMPIEZA DESDE LA RAIZ DE LA RUTA Y SE DESGLOZA CON TODOS SU ARCHIVOS Y/O CARPETAS
           
          imgsPrdct.sorted(Comparator.reverseOrder())
            .forEach(files -> {
              try {
                Files.delete(files);
                //Files.delete(rootId);
                System.out.println("SE ELIMINO : "+files);
              } catch (IOException e) {
                System.out.println("ERROR AL ELIMINAR : "+e.getMessage().toString());
                e.printStackTrace();
              }
            });
        } catch (Exception e) {
          System.out.println("ERROR AL CARGAR LAS IMAGENES : "+e.getMessage());
        }
      }
      );

    } catch (Exception e) {
      System.out.println("ERROR AL ACCEDER A LA CARPETA : "+e.getMessage());
    }

    try {
      Files.delete(rootId);
      System.out.println("CARPETA RAÍZ ELIMINADA: " + rootId);
    } catch (IOException e) {
      System.out.println("ERROR AL ELIMINAR LA CARPETA RAÍZ: " + e.getMessage());
    }
  
  } 


  @Override
  public Resource getResource(String filname) {
    try {
      Path file = rootLocation.resolve(filname);              //RUTA DEL ARCHIVO
      Resource resource = new UrlResource((file.toUri()));

      if (resource.exists() || resource.isReadable()) {
        return resource;
      } else {
        throw new RuntimeException("Could not read file: "+filname);
      }
    } catch (MalformedURLException e) {
      throw new RuntimeException("Could not read file: "+filname);
    }
  }

  
  
}
