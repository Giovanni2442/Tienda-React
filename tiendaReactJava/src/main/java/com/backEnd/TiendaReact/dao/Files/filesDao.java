package com.backEnd.TiendaReact.dao.Files;

import java.io.IOException;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Map;

import org.springframework.core.io.Resource;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.multipart.MultipartFile;

public interface filesDao {
  //--SUBIR ARCHIVOS--

  void init() throws IOException;         //METODO AUXILIAR DE PREPARACIÓN Y CREACIÓN DE CARPETA RAIZ DE ARCHIVOS
  Resource getResource(String filname);   //CARGAR ARCHIVO Ó TRAER ARCHIVO CON SU RUTA

  ArrayList<String> addFile(          //ALMACENA Y CREA LAS RUTAS URL
    String idPrdct,
    MultipartFile[] objFile,
    String[] colores,
    String[] imgId
  );

  void updtFile(                          //ACTUALIZA LAS CARPETAS DEL PRODUCTO
    String id,
    Map<String,Object> pru
  );

  void dltFile(String id);
  
}