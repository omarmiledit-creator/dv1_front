import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Tv } from '../model/tv.model';
import { TvService } from '../services/tv.service';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-tvs',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './tvs.component.html',
})
export class TvsComponent implements OnInit {
  tvs: Tv[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private tvService: TvService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.chargerTvs();
  }

  chargerTvs() {
    this.loading = true;
    this.errorMessage = '';
    this.tvService.listeTvs().subscribe({
      next: (prods) => {
        console.log(prods);
        this.tvs = prods;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement des TVs : ' + err.message;
        this.loading = false;
      }
    });
  }

  supprimerTv(s: Tv) {
    let conf = confirm("Etes-vous sûr ?");
    if (conf) {
      this.tvService.supprimerTv(s.idTv).subscribe({
        next: () => {
          console.log("TV supprimé");
          this.chargerTvs();
        },
        error: (err) => {
          this.errorMessage = 'Erreur lors de la suppression du TV : ' + err.message;
        }
      });
    }
  }
}
