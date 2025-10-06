package com.backEnd.TiendaReact.model.Productos;
import java.util.Map;

import org.hibernate.annotations.Cascade;
import org.hibernate.annotations.CascadeType;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

  //@Entity
  @Data
  @NoArgsConstructor        //GENERA CONSTRUCTOR VACIO DE LA CLASE
  @AllArgsConstructor
  @Builder
  @Embeddable
  //@Table(name = "Caracteristicas")
  public class Caracteristicas{
    
    //@Id
    //@Column(name = "IdPrdct")
    //private String IdPrdct;

    //@MapsId                                         //CLAVE PRIMARIA Y FORANEA 
    //@OneToOne 
    //@JoinColumn(name = "IdPrdct")                   //REFERENCIA A LA CLAVE FORANEA DEL PRODUCTO
    //@OnDelete(action = OnDeleteAction.CASCADE)
    //private Productos producto;                     //REFERENCIA A LA CLASE

    @Column(name = "categoria")
    private String categoria;
    @Column(name = "descuento")
    private String descuento;
    @Column(name = "marca")
    private String marca;
    @Column(name = "material")
    private String material;
    @Column(name = "leyenda")
    private String leyenda;
    @Column(name = "sexo")
    private String sexo;
    @Column(name = "subcategoria")
    private String subcategoria;

    @ElementCollection
    @CollectionTable(                                 //CREA LA TABLA "PrdctColores" Y LA UNE CON PRODUCTOS MEDIANTE SU ID
    name = "Carac_detalles",                         //NOMBRE DE LA TABLA
    joinColumns = @JoinColumn(name = "IdPrdct")    // UNION CON Productos
    )  
    @MapKeyColumn(name = "detallesKey")               //KEY DEL JSON
    @Column(name = "detallesValue")                   //VALUE DEL JSON
    @OnDelete(action = OnDeleteAction.CASCADE)
    @Cascade(value = {CascadeType.ALL})
    private Map<String,String> detalles;


    @ElementCollection
    @CollectionTable(
      name = "Carac_Tallas",
      joinColumns = @JoinColumn(name = "IdPrdct")
    )
    @MapKeyColumn(name = "TallaKey")
    @OnDelete(action = OnDeleteAction.CASCADE)
    @Cascade(value = {CascadeType.ALL})
    private Map<String,tallas_info> tallas;
}