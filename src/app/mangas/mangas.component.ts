import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Manga } from '../model/manga.model';
import { MangaService } from '../services/manga.service';
import { RouterLink } from '@angular/router';
import { Demographie } from '../model/demographie.model';
import { AuthService } from '../services/auth.service';



@Component({
  selector: 'app-mangas',
  standalone : true,
  imports: [CommonModule,RouterLink],
  templateUrl: './mangas.component.html'
})
export class MangasComponent implements OnInit {
  mangas: Manga[] = [];

  constructor(private mangaService: MangaService , public authService: AuthService) {}

  ngOnInit() : void {
    this.mangaService.listeMangas().subscribe(mans => { 
      console.log(mans); 
      this.mangas = mans; 
    });
  }

  chargerMangas(){ 
    this.mangaService.listeMangas().subscribe(man => { 
      console.log(man); 
      this.mangas = man; 
    }); 
  }
  
  supprimerManga(m: Manga){
  let conf = confirm("Etes-vous sûr ?"); 
  if (conf && m.idManga !== undefined) { // Ensure idManga is defined
    this.mangaService.supprimerManga(m.idManga).subscribe(() => {
      console.log("Manga supprimé"); 
      this.chargerMangas();
    });
  } else {
    console.error("Manga ID is undefined.");
  }
}


}
