import { Routes } from '@angular/router';
import { MangasComponent } from './mangas/mangas.component';
import { AddMangaComponent } from './add-manga/add-manga.component';
import { UpdateMangaComponent } from './update-manga/update-manga.component';
import { RechercheParDemographieComponent } from './recherche-par-demographie/recherche-par-demographie.component';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom.component';
import { ListeDemographiesComponent } from './liste-demographies/liste-demographies.component';
import { LoginComponent } from './login/login.component';
import { ForbiddenComponent } from './forbidden/forbidden.component';



export const routes: Routes = [
    {path: "mangas", component : MangasComponent},
    {path: "add-manga", component : AddMangaComponent},
    {path: "updateManga/:id" , component : UpdateMangaComponent},
    {path: "", redirectTo: "login", pathMatch: "full"},
    {path: "rechercheParDemographie", component : RechercheParDemographieComponent},
    {path: "rechercheParNom", component : RechercheParNomComponent},
    {path: "listedemographies", component : ListeDemographiesComponent},
    { path: 'login', component: LoginComponent },
    { path: 'app-forbidden', component: ForbiddenComponent },


];
