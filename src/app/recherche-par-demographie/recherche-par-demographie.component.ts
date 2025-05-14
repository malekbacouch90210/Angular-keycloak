import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Manga } from '../model/manga.model';
import { Demographie } from '../model/demographie.model';
import { MangaService } from '../services/manga.service';

@Component({
  selector: 'app-recherche-par-demographie',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './recherche-par-demographie.component.html'
})
export class RechercheParDemographieComponent implements OnInit {
  mangas!: Manga[];
  idDemographie!: number;
  demographies!: Demographie[];

  constructor(private mangaService: MangaService) {}

  ngOnInit(): void {
    this.mangaService.listeDemographies().subscribe(dems => {
      this.demographies = dems._embedded.demographies;
      console.log('Demographies:', dems);
    });
  }

  onChange() {
    if (this.idDemographie) {
      this.mangaService.rechercherParDemographie(this.idDemographie).subscribe(mans => {
        this.mangas = mans;
        console.log('Mangas filtrés:', mans);
      }, error => {
        console.error('Erreur lors de la recherche:', error);
      });
    } else {
      this.mangas = []; // Réinitialiser si aucune démographie sélectionnée
    }
  }
}