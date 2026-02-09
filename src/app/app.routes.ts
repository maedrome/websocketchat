import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',
        loadComponent: () => import('./chat-front/pages/chat-front')
    },
    {
        path:'**',
        redirectTo: ''
    }
];
