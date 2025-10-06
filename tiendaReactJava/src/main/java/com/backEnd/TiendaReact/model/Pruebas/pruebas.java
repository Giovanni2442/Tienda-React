package com.backEnd.TiendaReact.model.Pruebas;

import java.util.Map;

import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.MapKeyColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/* 
@Entity
@Builder
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "Pruebas")
public class pruebas {
  @Id
  @Column(name = "IdPru", nullable = false)
  private String IdPru;
  @Column(name = "nombre")
  private String nombre;
  @Column(name = "edad")
  private int edad;

  @ElementCollection
  @CollectionTable(
    name = "Tallas_Pru",
    joinColumns = @JoinColumn(name = "IdPru")
  )
  @MapKeyColumn(name = "TallaKey")
  private Map<String, tallas_info> tallasInfo;
}*/
