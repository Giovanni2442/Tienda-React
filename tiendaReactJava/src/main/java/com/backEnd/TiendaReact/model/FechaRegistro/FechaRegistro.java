package com.backEnd.TiendaReact.model.FechaRegistro;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


// --- ELEMENTOS PARA LA TABLA 'REGISTRO' --- //
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Embeddable
public class FechaRegistro {
 @Column(name = "fecha")
 private String fecha;
 @Column(name = "hora")
 private String hora; 
}
