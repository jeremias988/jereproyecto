import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { Libro } from '../../../../models/libro';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-new-product',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './new-product.html',
  styleUrl: './new-product.css'
})
export class NewProduct {
  // tipo string se inicia con comillas y tipo number con null
  nuevoProducto = new FormGroup({
    titulo: new FormControl('', Validators.required),
    descripcion: new FormControl('', Validators.required),
    precio: new FormControl(null, Validators.required),
    autor: new FormControl("",Validators.required),
    img: new FormControl(''),
    alt: new FormControl('')
  })

  coleccionProductos: Libro[] = [];
  private contadorId = 1;


  /**
   * @description metodo para la creacion de tarjetas segun formulario reactivo
   * "nuevoProducto"
   * condicional se ejecuta si el formulario es vàlido
   * Agregar nuevoProducto a coleccionProducto
   */
  crearProducto(){
    if(this.nuevoProducto.valid){
      const nuevoProducto: Libro = {
        id:this.contadorId++,
        //id es el unico valor que asignamos nosotros y no el usuario
        // el resto de propiedades toman el valor definido del formulario
        titulo: this.nuevoProducto.value.titulo!,
        autor:this.nuevoProducto.value.autor!,
        descripcion:this.nuevoProducto.value.descripcion!,
        precio:this.nuevoProducto.value.precio!
      }
    // enviar un metodo "push la constante "nuevoProducto"
   this.coleccionProductos.push(nuevoProducto);
   console.log("Nuevo producto agregado ", this.nuevoProducto);
   console.log("Estado de la coleccion actual: ",this.coleccionProductos);

   /*reseteamos formulariosc --- vaciamos casillero */
   this.nuevoProducto.reset()
    }
  }
}
