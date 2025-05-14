import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Demographie } from '../model/demographie.model';
import { Manga } from '../model/manga.model';
import { MangaService } from '../services/manga.service';

@Component({
  selector: 'app-add-manga',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-manga.component.html'
})
export class AddMangaComponent implements OnInit {
  demographies!: Demographie[];
  idDem: number = 1; // Valeur par défaut (Shonen)
  newDemographie!: Demographie;
  newManga = new Manga();

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private mangaService: MangaService
  ) {}

  ngOnInit() {
    this.mangaService.listeDemographies().subscribe(dem => {
      this.demographies = dem._embedded.demographies;
      console.log('Demographies:', dem);
    });
  }

  addManga() {
    // Chercher la démographie sélectionnée à partir de idDem
    const selectedDem = this.demographies?.find(dem => dem.idDem == this.idDem);
    if (selectedDem) {
      this.newManga.demographie = selectedDem;
    } else {
      console.error('Démographie non trouvée pour idDem:', this.idDem);
      return; // Arrêter si la démographie n'est pas trouvée
    }

    // Formatter la date si elle existe
    if (this.newManga.dateCreation) {
      this.newManga.dateCreation = new Date(this.newManga.dateCreation).toISOString().split('T')[0];
    }

    // Envoyer la requête à l'API
    console.log('Manga à ajouter:', this.newManga);
    this.mangaService.ajouterManga(this.newManga).subscribe(man => {
      console.log('Réponse API:', man);
      this.router.navigate(['mangas']);
    });
  }
}