import { Routes } from '@angular/router';
import { TvsComponent } from './tvs/tvs.component';
import { AddTvComponent } from './add-tv/add-tv.component';
import { UpdateTvComponent } from './update-tv/update-tv.component';
import { RechercheParMarqueComponent } from './recherche-par-marque/recherche-par-marque.component';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom.component';
import { ListeMarquesComponent } from './liste-marques/liste-marques.component';
import { LoginComponent } from './login/login.component';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { tvGuard } from './tv.guard';
import { RegisterComponent } from './register/register.component';
import { VerifEmailComponent } from './verif-email/verif-email.component';

export const routes: Routes = [
  { path: 'verifEmail', component: VerifEmailComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'tvs', component: TvsComponent },
  { path: 'add-tv', component: AddTvComponent, canActivate: [tvGuard] },
  { path: '', redirectTo: 'tvs', pathMatch: 'full' },
  { path: 'updateTv/:id', component: UpdateTvComponent },
  { path: 'rechercheParMarque', component: RechercheParMarqueComponent },
  { path: 'rechercheParNom', component: RechercheParNomComponent },
  { path: 'listeMarques', component: ListeMarquesComponent },
  { path: 'login', component: LoginComponent },
  { path: 'app-forbidden', component: ForbiddenComponent }
];
