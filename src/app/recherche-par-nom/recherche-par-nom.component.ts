import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Manga } from '../model/manga.model';
import { MangaService } from '../services/manga.service';

@Component({
  selector: 'app-recherche-par-nom',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './recherche-par-nom.component.html',
  styles: ``
})
export class RechercheParNomComponent implements OnInit {
  nomManga!: string;
  mangas!: Manga[];

  constructor(private mangaService: MangaService) {}

  ngOnInit(): void {
    this.mangaService.listeMangas().subscribe(mans => {
      console.log('Tous les mangas:', mans);
      this.mangas = mans;
    });
  }

  rechercherMangas() {
    if (this.nomManga) {
      this.mangaService.rechercherParNom(this.nomManga).subscribe(mans => {
        console.log('Mangas trouvés:', mans);
        this.mangas = mans;
      }, error => {
        console.error('Erreur lors de la recherche:', error);
      });
    } else {
      this.mangaService.listeMangas().subscribe(mans => {
        console.log('Tous les mangas:', mans);
        this.mangas = mans;
      });
    }
  }
}