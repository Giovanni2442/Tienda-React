package com.backEnd.TiendaReact.model.UsuarioInventario;
import com.backEnd.TiendaReact.model.FechaRegistro.FechaRegistro;

import jakarta.persistence.Column;
import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "UsuInvent")
public class UsuarioInventario {
  @Id
  @Column(name = "IdUsuInv")
  private String IdUsuInv;
  @Column(name = "nombre")
  private String nombre;
  @Column(name = "apellidos")
  private String apellidos;
  @Column(name = "sexo")
  private String sexo;
  @Column(name = "telefono")
  private String telefono;
  @Column(name = "email")
  private String email;
  @Column(length = 255, name = "password")
  private String password;
  @Column(name = "rol") 
  private String rol;
  @Embedded
  private FechaRegistro registro;
  /* 
  @ElementCollection
  @CollectionTable(
    name = "Registro_Usser",
    joinColumns = @JoinColumn(name = "IdUsuInv")
  )
  // @MapKeyColumn(name = "idRegistro")
  @OnDelete(action = OnDeleteAction.CASCADE)
  @Cascade(value = {CascadeType.ALL})
  private Map<String,registro_usser> registro;*/

}
