package com.backEnd.TiendaReact.model.Productos;

import java.util.Map;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import com.backEnd.TiendaReact.model.FechaRegistro.FechaRegistro;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Builder
@Data                     //GENERA GETTERS Y SETTERS
@NoArgsConstructor        //GENERA CONSTRUCTOR VACIO DE LA CLASE
@AllArgsConstructor       //GENERA CONSTRUCTOR CON LOS ATRIBUTOS DE LA CLASE
@Table(name = "Productos")
public class Productos {

  @Id
  @Column(name = "IdProducto",nullable = false)
  private String IdProducto;
  @Column(name = "nombre", nullable = false)
  private String nombre;
  @Column(name = "precio", nullable = false)
  private Double precio;
  @Column(name = "stockTotal", nullable = false)
  private Long stockTotal;
  @Column(name = "status", nullable = false)
  private String status;

  @Embedded
  private FechaRegistro registro;

  @OneToMany(cascade = jakarta.persistence.CascadeType.ALL)
  @OnDelete(action = OnDeleteAction.CASCADE)            //DECLARAR EL MAPA COMO UNA ELIMINACIÓN EN CASCADA
  @JoinColumn(name = "IdPrdct")
  private Map<String,Colores> color;

  @Embedded
  private Caracteristicas carac;

  /* 
  @ElementCollection                                    //ESPECIFICA UNA COLECCIÓN DE DATOS
  @CollectionTable(                                     //CREA LA TABLA "PrdctColores" Y LA UNE CON PRODUCTOS MEDIANTE SU ID
    name = "PrdctColores",                              //NOMBRE DE LA TABLA
    joinColumns = @JoinColumn(name = "IdPrdct")         //UNION CON Productos
  )  
  @MapKeyColumn(name = "colorKey")                      //KEY DEL JSON
  @Column(name = "colorValue")                          //VALUE DEL JSON
  @OnDelete(action = OnDeleteAction.CASCADE)            //DECLARAR EL MAPA COMO UNA ELIMINACIÓN EN CASCADA
  @Cascade(value = {CascadeType.ALL})                   //TIPO DE EFECTOS EN CASCADA COMO 'ALL'
  private Map<String,Colores> color;*/
  
}