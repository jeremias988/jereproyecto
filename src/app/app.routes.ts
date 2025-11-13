import { Routes } from '@angular/router';
import { Home } from './page/historia nacional/home';
import { About } from './page/terror/about';
import { Contact } from './page/ciencia_ficcion/contact';
import { Product } from './page/product/products';
import { Nosotros } from './componentes/nosotros/nosotros';
import { Aventura } from './page/aventura/aventura';
import { Cocina } from './page/cocina/cocina';
import { Romance } from './page/romance/romance';



export const routes: Routes = [
    {path: "home", component:Home},
    {path: "terror", component:About},
    {path: "contact", component:Contact},
    {path: "products", component:Product},
    {path: "nosotros", component:Nosotros},
    {path: "aventura", component:Aventura},
    {path: "cocina", component:Cocina},
    {path: "romance", component:Romance},
    {path: "product", component:Product},
    
];
