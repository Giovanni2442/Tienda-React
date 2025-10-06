package com.backEnd.TiendaReact.model.Carrito;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter @Setter
@Table(name = "Carrito")
public class Carrito{
  @Id
  @Column(name = "IdCarrito")
  private String IdCarrito;
  @Column(name = "cantidad")
  private int cantidad;
  @Column(name = "subTotal")
  private Float subTotal;
  @Column(name = "precioUnit")
  private Float precioUnit;          //HACER REFERENCIA MEDIANTE EL ID DEL PRODUCTO
}

