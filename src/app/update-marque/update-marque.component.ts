import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Marque } from '../model/marque.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-marque',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './update-marque.component.html',
  styles: ``
})
export class UpdateMarqueComponent implements OnInit {
  @Input() marque: Marque = { idMar: 0, nomMar: '' };
  @Input() ajout: boolean = true;
  @Output() marqueUpdated = new EventEmitter<Marque>();

  constructor() {}

  ngOnInit(): void {
    console.log('UpdateMarque ngOnInit:', this.marque);
  }

  saveMarque() {
    this.marqueUpdated.emit({ ...this.marque }); // Emit a copy
  }
}