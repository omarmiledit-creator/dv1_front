import { Component, OnInit } from '@angular/core';
import { Marque } from '../model/marque.model';
import { TvService } from '../services/tv.service';
import { CommonModule } from '@angular/common';
import { UpdateMarqueComponent } from '../update-marque/update-marque.component';

@Component({
  selector: 'app-liste-marques',
  standalone: true,
  imports: [CommonModule, UpdateMarqueComponent],
  templateUrl: './liste-marques.component.html',
  styles: ``
})
export class ListeMarquesComponent implements OnInit {
  marques: Marque[] = [];
  updatedMar: Marque = { idMar: 0, nomMar: '' };
  ajout: boolean = true;

  constructor(private tvService: TvService) {}

  ngOnInit(): void {
    this.chargerMarques();
  }

  chargerMarques() {
    this.tvService.listeMarques().subscribe({
      next: (data) => {
        this.marques = data._embedded?.marques || data;
        console.log('Marques loaded:', this.marques);
      },
      error: (err) => {
        console.error('Error loading marques:', err);
      }
    });
  }

  marqueUpdated(mar: Marque) {
    console.log('Marque updated event:', mar);
    if (this.ajout) {
      this.tvService.addMarque(mar).subscribe({
        next: () => {
          this.chargerMarques();
          this.resetForm();
        },
        error: (err) => console.error('Error adding marque:', err)
      });
    } else {
      this.tvService.updateMarque(mar).subscribe({
        next: () => {
          this.chargerMarques();
          this.resetForm();
        },
        error: (err) => console.error('Error updating marque:', err)
      });
    }
  }

  updateMar(mar: Marque) {
    this.updatedMar = { ...mar }; // copie pour éviter de modifier l’original
    this.ajout = false;
  }

  resetForm() {
    this.updatedMar = { idMar: 0, nomMar: '' };
    this.ajout = true;
  }
}
