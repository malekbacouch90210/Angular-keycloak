import { Routes } from '@angular/router';
import { MangasComponent } from './mangas/mangas.component';
import { AddMangaComponent } from './add-manga/add-manga.component';
import { UpdateMangaComponent } from './update-manga/update-manga.component';
import { RechercheParDemographieComponent } from './recherche-par-demographie/recherche-par-demographie.component';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom.component';
import { ListeDemographiesComponent } from './liste-demographies/liste-demographies.component';
import { LoginComponent } from './login/login.component';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { VerifEmailComponent } from './verif-email/verif-email.component';
/*import { mangaGuard } from './manga.guard';*/
import { UserProfileComponent } from './user-profile/user-profile.component';
import { RegisterComponent } from './register/register.component';
import { canActivateAuthRole } from './guard/auth-role.guard';



export const routes: Routes = [
    {path: "mangas", component : MangasComponent , canActivate: [canActivateAuthRole], data: { role: 'ADMIN' }},
    // {path: "add-manga", canActivate:[mangaGuard], component : AddMangaComponent},
    {path: "updateManga/:id" , component : UpdateMangaComponent},
    {path: "", redirectTo: "", pathMatch: "full"},
    {path: "rechercheParDemographie", component : RechercheParDemographieComponent},
    {path: "rechercheParNom", component : RechercheParNomComponent},
    // {path: "listedemographies", canActivate:[mangaGuard], component : ListeDemographiesComponent},
    { path: 'login', component: LoginComponent },
    {path:'register',component:RegisterComponent},
    { path: 'app-forbidden', component: ForbiddenComponent },
    { path: 'verifEmail', component: VerifEmailComponent },
    { path: 'profile', component: UserProfileComponent},
    { path: 'forbidden', component: ForbiddenComponent }


];
