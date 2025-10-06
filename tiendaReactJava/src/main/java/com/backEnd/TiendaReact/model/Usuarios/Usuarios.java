package com.backEnd.TiendaReact.model.Usuarios;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor        //GENERA CONSTRUCTOR VACIO DE LA CLASE
@AllArgsConstructor 
@Table(name = "Usuarios")
public class Usuarios {
  @Id
  @Column(name = "IdUsuario")
  private String IdUsuario;

  @Column(name = "nombre")
  private String nombre;
  @Column(name = "apellidos")
  private String apellidos;
  @Column(name = "tel")
  private String tel;
  @Column(name = "email")
  private String email;
  @Column(name = "password")
  private String password;
  
  //@OneToOne   : RELACIÓN DE TABLAS UNO A UNO ENTRE DOS ENTIDADES O MODELOS
  //mappedBy    : HACE REFERENCIA A LA ENTIDAD QUE SE RELACIÓNARA
  //cascade     : DEFINE EL COMPORTAMIENTO EN CASCADA COMO ON DELETE CASCADE U OTRAS OPERACIÓNES
  //@OneToOne(mappedBy = "usuario", cascade = jakarta.persistence.CascadeType.ALL, orphanRemoval = true)
  @Embedded
  private Direccion direccion;

}
