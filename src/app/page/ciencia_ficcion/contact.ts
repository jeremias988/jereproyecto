import { Component } from '@angular/core'; 
import { Libro } from '../../models/libro';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  imports: [CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
 public Libros : Libro []
 constructor(){
  this.Libros=[
    {
      id: 1,
      titulo: "Dune",
      img:"https://images.cdn1.buscalibre.com/fit-in/360x360/bb/1f/bb1f2daa9d7fdb7bc9caf1006b329ca5.jpg",
      autor: "Frank Herbert",
      descripcion: "Es la historia del joven Paul Atreides en el planeta desértico Arrakis, la única fuente de la valiosa especia melange. Tras una traición de la Casa Harkonnen, Paul y su madre deben sobrevivir en el inhóspito desierto, lo que lo lleva a convertirse en una figura mesiánica para los nativos Fremen y a desencadenar una lucha por el control del universo.",
      publicacion:new Date ('16-08-1965'),
      precio:30000,
    },
    {
     id: 2,
     titulo: "Harry Potter: Y la piedra filosofal",
     img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnhY4RxENMk4JfHI42nhxczz7Mx7PiuhgX5g&s",
     autor:"J.K.Rowling",
     descripcion:"La agente del FBI en formación, Clarice Starling, quien debe entrevistar al brillante y peligroso asesino encarcelado, el Dr. Hannibal Lecter, para obtener información que la ayude a atrapar a otro asesino en serie, conocido como Buffalo Bill.",
     publicacion: new Date ("26-06-1997"),
     precio:27599,
    },
    {
     id: 3,
     titulo: "La Guerra de Mundos",
     img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7opehNi-BOP4IU_dDWKQDkxKoIJ0vyYFdvQ&s",
     autor: "H.G.Wells",
     descripcion: "La historia se cuenta desde la perspectiva de un protagonista anónimo en primera persona, quien sobrevive a la aniquilación inicial mientras los marcianos usan sus máquinas de guerra y rayos de calor para destruir el sur de Inglaterra.",
     publicacion: new Date("05-06-1898"),
     precio: 19999,
    },
      {
     id: 4,
     titulo: "El Señor de los Anillos: la comunidad del anillo",
     img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD5WEb-c9u53LqscA0_jkOWJdbNcVo0sBnPg&s",
     autor: " J.R.R. Tolkien",
     descripcion: "La historia narra cómo el hobbit Frodo Bolsón debe llevar el Anillo Único hasta Mordor para destruirlo. Para ello, se forma una comunidad de nueve miembros (un mago, un elfo, un enano, dos hombres y cuatro hobbits) que lo acompañan en su peligroso viaje a través de la Tierra Media, huyendo de las fuerzas del señor oscuro Sauron. ",
     publicacion: new Date("29-07-1954"),
     precio: 62900,
    }
  ]
 } 

 // variable para obtener los datos de un producto/tarjete seleccionada
productoSeleccionado: any = null;
/**
 * 
 *@descripcion metodo para ver mas informacion de un producto
  recibe como parametro in producto de tipo "aby" y lo asigna a la variable "productoSeleccionado"
 */

  verMas(producto: any){
    this.productoSeleccionado=producto
  }
}

