import { Component, OnInit } from '@angular/core';
import { Tv } from '../model/tv.model';
import { Marque } from '../model/marque.model';
import { TvService } from '../services/tv.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recherche-par-marque',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './recherche-par-marque.component.html',
  styles: ``
})
export class RechercheParMarqueComponent implements OnInit {

  tvs!: Tv[];
  idMarque!: number;
  marques!: Marque[];

  constructor(private tvService: TvService) {}
  ngOnInit(): void {
    this.tvService.listeMarques().subscribe({
      next: (response) => {
        this.marques = response._embedded.marques;
        console.log('Marques loaded:', this.marques);
      },
      error: (err) => {
        console.error('Error loading marques:', err);
      }
    });
  }

  onChange() {
    if (this.idMarque) {
      this.tvService.rechercherParMarque(this.idMarque).subscribe({
        next: (tvs) => {
          this.tvs = tvs;
          console.log('Filtered tvs:', tvs);
        },
        error: (err) => {
          console.error('Error filtering tvs:', err);
        }
      });
    }
  }
}
