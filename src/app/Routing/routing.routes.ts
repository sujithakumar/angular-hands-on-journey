
import { Routes } from '@angular/router';

import { About } from "./about/about";
import { Contact } from "./contact/contact";
import { Home } from "./home/home";
import { Reviews } from "./reviews/reviews";


export const ROUTING_CHILDREN : Routes = [
    {
        path: 'home',
        component: Home
    },
    {
        path: 'about',
        component: About
    },
    {
        path: 'contact/:id',
        component: Contact
    },
    {
        path: 'review/:id/:count',
        component: Reviews,
        outlet: 'sidebar'
    }
]

