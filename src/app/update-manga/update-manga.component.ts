import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Manga } from '../model/manga.model';
import { MangaService } from '../services/manga.service';
import { Demographie } from '../model/demographie.model';


@Component({
  selector: 'app-update-manga',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-manga.component.html',
  styles: ``
})
export class UpdateMangaComponent implements OnInit {
  currentManga = new Manga();
  demographies!: Demographie[];
  updatedDemId!: number;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private mangaService: MangaService
  ) {}

  ngOnInit(): void {
    // Charger les démographies
    this.mangaService.listeDemographies().subscribe(dems => {
      this.demographies = dems._embedded.demographies;
      console.log('Demographies:', dems);
    });

    // Charger le manga à modifier
    this.mangaService.consulterManga(this.activatedRoute.snapshot.params['id']).subscribe(man => {
      this.currentManga = man;
      this.updatedDemId = this.currentManga.demographie ? this.currentManga.demographie.idDem : 1; // Valeur par défaut si demographie est undefined
      console.log('Current Manga:', this.currentManga);
    });
  }

  updateManga() {
    // Mettre à jour la démographie du manga
    this.currentManga.demographie = this.demographies.find(dem => dem.idDem == this.updatedDemId)!;
    this.mangaService.updateManga(this.currentManga).subscribe(man => {
      this.router.navigate(['mangas']);
    });
  }
}