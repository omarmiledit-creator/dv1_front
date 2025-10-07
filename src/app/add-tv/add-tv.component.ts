import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Tv } from '../model/tv.model';
import { TvService } from '../services/tv.service';
import { Marque } from '../model/marque.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-tv',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './add-tv.component.html'
})
export class AddTvComponent implements OnInit {
  newTv = new Tv();
  marques: Marque[] = [];
  newIdMar: number | null = null;
  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private tvService: TvService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadMarques();
  }

  loadMarques() {
    this.loading = true;
    this.errorMessage = '';
    this.tvService.listeMarques().subscribe({
      next: (cats) => {
        console.log(cats);
        this.marques = cats._embedded.marques;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement des marques : ' + err.message;
        this.loading = false;
      }
    });
  }

  trackByMar(index: number, mar: Marque): number {
    return mar.idMar;
  }

  addTv() {
    if (this.newIdMar === null) {
      this.errorMessage = 'Veuillez sélectionner une marque.';
      return;
    }
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';
    const selectedMar = this.marques.find(mar => mar.idMar === this.newIdMar);
    if (!selectedMar) {
      this.errorMessage = 'Marque sélectionnée non valide.';
      this.loading = false;
      return;
    }
    this.newTv.marque = selectedMar;
    this.tvService.ajouterTv(this.newTv).subscribe({
      next: () => {
        this.successMessage = 'TV ajouté avec succès !';
        this.loading = false;
        this.router.navigate(['tvs']);
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors de l\'ajout du TV : ' + err.message;
        this.loading = false;
      }
    });
  }
}
