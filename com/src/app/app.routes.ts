import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Products } from './produts/produts';
import { Contact } from './contact/contact';
import { single } from 'rxjs';
import { Single } from './single/single';

export const routes: Routes = [
    {
        path:'',component:Home
    },
    {
        path:'about',component:About 
    },
    {
        path:'produts',component:Products 
    },
    {
        path:'contact',component:Contact
    },
    {
        path:'produts/:id',component:Single
    }
];
