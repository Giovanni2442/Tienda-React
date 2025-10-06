package com.backEnd.TiendaReact.model.Productos;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// --- ELEMENTOS PARA LA TABLA 'TALLAS' --- 
@Data
@NoArgsConstructor
@AllArgsConstructor
@Embeddable
public class tallas_info {
  @Column(name = "talla") 
  private int talla; 
  @Column(name = "stock") 
  private int stock;
}
