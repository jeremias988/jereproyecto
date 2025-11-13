import { Component } from '@angular/core'; 
import { Libro } from '../../models/libro';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Product {
 public Libros : Libro []
 constructor(){
  this.Libros=[
    {
      id: 1,
      titulo: "Jurassik Park",
      img:"https://images.cdn3.buscalibre.com/fit-in/360x360/28/55/28553533d8503c62793e6519e92019d7.jpg",
      autor: "Michel Crichton",
      descripcion: "Es la historia de un parque temático en una isla remota donde se han clonado dinosaurios mediante ingeniería genética.",
      publicacion:new Date ('20-10-1990'),
      precio:27800,
    },
    {
     id: 2,
     titulo: "El Resplandor",
     img:"https://acdn-us.mitiendanube.com/stores/004/088/117/products/660374-03d98eee390563b6db17292976446126-1024-1024.jpg",
     autor:"Stephen King",
     descripcion:"El Resplandor explora temas como el alcoholismo, la violencia doméstica, la desintegración familiar y las consecuencias de ceder a los impulsos y deseos más oscuros .",
     publicacion: new Date ("28-01-1977"),
     precio:23000,
    },
    {
     id: 3,
     titulo: "La Naranja Mecanica",
     img: "https://www.planetadelibros.com.ar/usuaris/libros/fotos/49/original/48012_portada_la-naranja-mecanica_anthony-burgess_202306090959.jpg",
     autor: "Anthony Burgess",
     descripcion: " La novela aborda el conflicto entre el individuo y el Estado, el castigo de jóvenes delincuentes y la posibilidad o no de redención.",
     publicacion: new Date("1-1-1962"),
     precio: 35500,
    },
      {
     id: 4,
     titulo: "Rebelion en la Granja",
     img: "https://images.cdn2.buscalibre.com/fit-in/360x360/03/05/03056fc1f0f830b81b7f92a74b5ce27e.jpg",
     autor: " George Orwell",
     descripcion: "El libro narra la rebelión de los animales de una granja contra sus amos humanos para establecer un sistema de igualdad.",
     publicacion: new Date("17-8-1945"),
     precio: 20000,
    },
       {
     id: 5,
     titulo: "Diana: su verdadera historia",
     img: "https://sbslibreria.vtexassets.com/arquivos/ids/5142020/QxaVoEWrCD3Nc-89pDr-Anxq37M-.jpg?v=638896744584200000",
     autor: "Andrew Morton",
     descripcion: "El libro narra Los secretos más íntimos de la princesa que cambió la monarquía británica para siempre. Cuando esta obra, escrita en colaboración con la princesa de Gales, se publicó por primera vez en junio de 1992, cambió para siempre la opinión pública sobre Diana y sobre la monarquía británica",
     publicacion: new Date("20-10-1992"),
     precio: 20000,
    },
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

