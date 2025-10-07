import { Component, OnInit } from '@angular/core';
import { Tv } from '../model/tv.model';
import { TvService } from '../services/tv.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-recherche-par-nom',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl:'./recherche-par-nom.component.html',
  styleUrls: []
})
export class RechercheParNomComponent implements OnInit {
  tvs: Tv[] = [];
  allTvs: Tv[] = [];
  nomTv: string = '';

  constructor(private tvService: TvService) {}

  ngOnInit(): void {
    this.tvService.listeTvs().subscribe({
      next: (tvs) => {
        this.tvs = tvs;
        this.allTvs = tvs;
      },
      error: (err) => console.error('Error fetching tvs:', err)
    });
  }

  rechercherTvs(): void {
    if (this.nomTv.trim()) {
      this.tvService.rechercherParNom(this.nomTv).subscribe({
        next: (tvs) => {
          this.tvs = tvs;
        },
        error: (err) => {
          console.error('Error searching tvs:', err);
          this.tvs = [];
        }
      });
    } else {
      this.tvs = [...this.allTvs];
    }
  }

  onKeyUp(searchTerm: string): void {
    if (searchTerm.trim()) {
      this.tvs = this.allTvs.filter(
        (item) =>
          item.nomTv.toLowerCase().includes(searchTerm.toLowerCase())
      );
    } else {
      this.tvs = [...this.allTvs];
    }
  }
}
