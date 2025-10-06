package com.backEnd.TiendaReact.model.Usuarios;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

  //@Entity
  @Data
  @NoArgsConstructor        //GENERA CONSTRUCTOR VACIO DE LA CLASE
  @AllArgsConstructor 
  @Embeddable
  @Table(name = "Direccion")
  public class Direccion{
    //@Id
    //@Column(name = "IdUsr")
    //private String IdUsr;

    //@MapsId
    //@OneToOne
    //@JoinColumn(name = "IdUsuario")
    //private Usuarios usuario;

    @Column(name = "pais")              //AVERIGURAR SI SE PUEDE TRAER UNA API CON UN LISTADO DE PAISES
    private String pais;
    @Column(name = "ciudad")
    private String ciudad;
    @Column(name = "municipio")
    private String municipio;
    @Column(name = "cp")               //CODIGO POSTAL
    private String cp;
    @Column(name = "direccion")
    private String direccion;
    @Column(name = "instrucciones")   //Instrucciónes de entrega (OPCIONAL)
    private String instrucciones;
}
