import { Component } from '@angular/core'; 
import { Libro } from '../../models/libro';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
 public Libros : Libro []
 constructor(){
  this.Libros=[
    {
      id: 1,
      titulo: "IT",
      img:"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiUXRw6k5f7fXUY_TBKKPGjcQNKf7Rd9CEJRagBo4w__nPE9KMCWFF3DR9mBwb1CIGVC-pz43PRkNgpnyrKTVnoBYGSsb5XJdxEzT2Z3OQOHT3nfsxQF8KkAwnJoBlcJjcgDSWRg5N8vHU/s1600/eso.jpg",
      autor: "Stephen King",
      descripcion: "Un grupo de niños marginados, conocidos como el Club de los Perdedores, que deben luchar contra una entidad antigua y cambiante de forma que se alimenta del miedo en el pueblo de Derry",
      publicacion:new Date ('15-9-1986'),
      precio:45000,
    },
    {
     id: 2,
     titulo: "Frankenstein o el moderno prometeo",
     img:"https://www.penguinlibros.com/mx/2496489/frankenstein-o-el-moderno-prometeo.jpg",
     autor:"Mary Shelley",
     descripcion:"La historia de un joven y ambicioso científico, Victor Frankenstein, que logra dar vida a una criatura creada a partir de partes de cadáveres. Rechazada por su terrible apariencia, la criatura se rebela contra su creador, buscando venganza por su soledad y sufrimiento.",
     publicacion: new Date ("01-01-1818"),
     precio:16000,
    },
    {
     id: 3,
     titulo: "Coraline",
     img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbe-BcUD_vQYcPGZvc24HRq_MAhztqzfwiHg&s",
     autor: "Neil Gaiman",
     descripcion: "La novela aborda el conflicto entre el individuo y el Estado, el castigo de jóvenes delincuentes y la posibilidad o no de redención.",
     publicacion: new Date("02-07-2002"),
     precio: 26000,
    },
      {
     id: 4,
     titulo: "Dracula",
     img: "https://images.cdn3.buscalibre.com/fit-in/360x360/55/d1/55d1461e3e51b4d3566051a79a294522.jpg",
     autor: "Bram Stocker",
     descripcion: "La historia se centra en la figura del vampiro conde Drácula y su lucha contra un grupo de héroes liderados por el doctor Van Helsing",
     publicacion: new Date("26-5-1897"),
     precio: 20000,
    }
  ]
 } 
}