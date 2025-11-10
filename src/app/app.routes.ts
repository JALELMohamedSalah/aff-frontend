import { Routes } from '@angular/router';
import { VendorCreate } from './components/vendor-create/vendor-create';

export const routes: Routes = [

    {path: 'vendor/create', component: VendorCreate},
    {path:'', redirectTo:'/vendor/create', pathMatch: 'full'}
];
