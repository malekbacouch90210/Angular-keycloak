import { Component, Input, OnInit } from '@angular/core';
import { Demographie } from '../model/demographie.model';
import { MangaService } from '../services/manga.service';
import { UpdateDemographieComponent } from "../update-demographie/update-demographie.component";
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-liste-demographies',
  standalone: true,
  imports: [CommonModule, UpdateDemographieComponent],
  templateUrl: './liste-demographies.component.html',
  styles: ['']
})
export class ListeDemographiesComponent implements OnInit {
  demographies!: Demographie[];
  updatedDem: Demographie = { idDem: 0, nomDem: '' };
  ajout: boolean = true;

  constructor(private mangaService: MangaService) {}

  ngOnInit(): void {
    this.chargerDemographies();
  }

  chargerDemographies(): void {
    this.mangaService.listeDemographies().subscribe(dems => {
      this.demographies = dems._embedded.demographies;
      console.log('Demographies:', dems);
    });
  }

  demographieUpdated(event: any): void {
    const dem: Demographie = event as Demographie; // Type assertion to resolve NG5
    console.log('Demographie updated event:', dem);
    if (this.ajout) {
      this.mangaService.ajouterDemographie(dem).subscribe(() => {
        this.chargerDemographies();
        this.updatedDem = { idDem: 0, nomDem: '' };
        this.ajout = true;
      });
    } else {
      this.mangaService.updateDemographie(dem).subscribe(() => {
        this.chargerDemographies();
        this.updatedDem = { idDem: 0, nomDem: '' };
        this.ajout = true;
      });
    }
  }

  updateDem(dem: Demographie): void {
    this.updatedDem = { ...dem };
    this.ajout = false;
  }
}