import { Routes } from '@angular/router';
import { Home } from './page/home/home';
import { About } from './page/about/about';
import { Contact } from './page/contact/contact';
import { Products } from './page/products/products';

export const routes: Routes = [
    {path: "home", component:Home},
    {path: "about", component:About},
    {path: "contact", component:Contact},
    {path: "products", component:Products}
];
