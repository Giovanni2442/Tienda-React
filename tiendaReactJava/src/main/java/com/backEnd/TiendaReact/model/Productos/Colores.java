package com.backEnd.TiendaReact.model.Productos;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.hibernate.annotations.Cascade;
import org.hibernate.annotations.CascadeType;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import com.fasterxml.jackson.annotation.JsonAlias;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
//@NoArgsConstructor
//@AllArgsConstructor
//@Builder

public class Colores {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long IdClr;

  @ElementCollection
  @CollectionTable(                                  //CREA LA TABLA "PrdctColores" Y LA UNE CON PRODUCTOS MEDIANTE SU ID
  name = "imagenes",                                //NOMBRE DE LA TABLA
  joinColumns = @JoinColumn(name = "IdClr")         //UNION CON Colores
  )  
  @MapKeyColumn(name = "ImgKey")               //KEY DEL JSON
  @Column(name = "ImgValue")                   //VALUE DEL JSON
  @OnDelete(action = OnDeleteAction.CASCADE)
  @Cascade(value = {CascadeType.ALL})
  @JsonAlias({"AZUL", "ROJO", "VERDE"})         //ESPECIFICA LOS TIPO DE NOMBRES PARA EL MAP
  private Map<String,String> imagenes = new HashMap<>();
}
