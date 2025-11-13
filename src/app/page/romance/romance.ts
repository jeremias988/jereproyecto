import { Component } from '@angular/core';
import { Libro } from '../../models/libro';

@Component({
  selector: 'app-romance',
  imports: [],
  templateUrl: './romance.html',
  styleUrl: './romance.css'
})
export class Romance {
public Libros : Libro []
 constructor(){
  this.Libros=[
    {
      id: 1,
      titulo: "El amor en los tiempos del cólera",
      img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkejpZ_cWm3v_AcLX5VcxNXExbjkSCNQU_GQ&s",
      autor: "Gabriel García Márquez",
      descripcion: "Este libro narra la historia de amor de 51 años, 9 meses y 4 días entre Florentino Ariza y Fermina Daza. A pesar de su pasión juvenil, Fermina se casa con el Dr. Juvenal Urbino por conveniencia social y estabilidad, mientras Florentino espera pacientemente por ella, refugiándose en múltiples relaciones amorosas transitorias.",
      publicacion:new Date ('13-07-1985'),
      precio:15000,
    },
    {
     id: 2,
     titulo: "Ana Karenina",
     img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfqh6PtALsBWBOp5jhLawJnDQgmvGRPdbNVQ&s",
     autor:"León Tolstói",
     descripcion:"La historia se centra en la vida de Ana Karenina, una mujer casada con un alto funcionario que se enamora de un joven militar y decide dejarlo todo por él, desafiando así las férreas convenciones sociales de la época. ",
     publicacion: new Date ("18-10-1878"),
     precio:10000,
    },
    {
     id: 3,
     titulo: "Bajo la misma estrella",
     img: "https://images.cdn3.buscalibre.com/fit-in/520x520/f2/67/f267cdd7d83a8b08394786f07f950ea1.jpg",
     autor: "John Green",
     descripcion: "narra la historia de Hazel Grace Lancaster, una adolescente con cáncer de tiroides en etapa terminal que usa oxígeno, y Augustus Gus Waters, un joven optimista que tuvo cáncer y perdió una pierna. ",
     publicacion: new Date("10-01-2012"),
     precio: 27000,
    },
      {
     id: 4,
     titulo: "A tres metros sobre el cielo",
     img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBroPYoqkraYjhhsOPdBuyMJnhstgxVd4bHA&s",
     autor: "Federico Moccia",
     descripcion: "La historia trata sobre la intensa y prohibida historia de amor entre Babi, una estudiante modelo y de buena familia, y Step, un joven violento y rebelde, ambos de mundos opuestos en la Roma contemporánea.",
     publicacion: new Date("26-5-1992"),
     precio: 2000,
    }
  ]
 } 
}
