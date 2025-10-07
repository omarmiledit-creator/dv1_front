import { Component, OnInit } from '@angular/core';
import { Tv } from '../model/tv.model';
import { ActivatedRoute, Router } from '@angular/router';
import { TvService } from '../services/tv.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Marque } from '../model/marque.model';

@Component({
  selector: 'app-update-tv',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-tv.component.html',
  styles: ``
})
export class UpdateTvComponent implements OnInit {
  currentTv = new Tv();
  marques: Marque[] = [];
  updatedMarId: number | null = null;
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private tvService: TvService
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
        this.loadTv();
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement des marques : ' + err.message;
        this.loading = false;
      }
    });
  }

  loadTv() {
    const id = +this.activatedRoute.snapshot.params['id'];
    this.tvService.consulterTv(id).subscribe({
      next: (tv) => {
        this.currentTv = tv;
        this.updatedMarId = tv.marque?.idMar || null;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement du TV : ' + err.message;
        this.loading = false;
      }
    });
  }

  trackByMarque(index: number, mar: Marque): number {
    return mar.idMar;
  }

  updateTv() {
    if (this.updatedMarId === null) {
      this.errorMessage = 'Veuillez sélectionner une marque.';
      return;
    }
    this.loading = true;
    this.errorMessage = '';
    const selectedMar = this.marques.find(mar => mar.idMar === this.updatedMarId);
    if (!selectedMar) {
      this.errorMessage = 'Marque sélectionnée non valide.';
      this.loading = false;
      return;
    }
    this.currentTv.marque = selectedMar;
    this.tvService.updateTv(this.currentTv).subscribe({
      next: () => {
        this.router.navigate(['tvs']);
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors de la mise à jour du TV : ' + err.message;
        this.loading = false;
      }
    });
  }
}
