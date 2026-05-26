import { Routes } from '@angular/router';
import { Traductor } from './components/traductor/traductor';

export const routes: Routes = [
    {path: "traductor", component: Traductor},
    {path: "", redirectTo: "home", pathMatch: "full"}
];
