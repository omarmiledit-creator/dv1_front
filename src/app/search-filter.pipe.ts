import { Pipe, PipeTransform } from '@angular/core';
import { Vetement } from './model/tv.model';

@Pipe({
  name: 'searchFilter',
  standalone: true
})
export class SearchFilterPipe implements PipeTransform {
  transform(vetements: Vetement[], searchText: string): Vetement[] {
    if (!vetements) return [];
    if (!searchText) return vetements;
    
    searchText = searchText.toLowerCase();
    
    return vetements.filter(supp => {
      return supp.nomVetement.toLowerCase().includes(searchText) ||
             (supp.marque && supp.marque.nomMar.toLowerCase().includes(searchText)) 
    });
  }
}