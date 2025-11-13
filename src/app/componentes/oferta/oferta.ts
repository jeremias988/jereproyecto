import { Component } from '@angular/core'; 
import { Libro } from '../../models/libro';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './oferta.html',
  styleUrl: './oferta.css'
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
      descripcion: "Oferta del 25% descuento",
      publicacion:new Date ('15-9-1986'),
      precio:45000,
    },
    {
     id: 2,
     titulo: "La Naranja Mecanica",
     img: "https://www.planetadelibros.com.ar/usuaris/libros/fotos/49/original/48012_portada_la-naranja-mecanica_anthony-burgess_202306090959.jpg",
     autor: "Anthony Burgess",
     descripcion: "Oferta de 2x1.",
     publicacion: new Date("1-1-1962"),
     precio: 35500,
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
