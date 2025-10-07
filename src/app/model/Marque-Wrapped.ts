import { Marque } from "./marque.model";


export interface MarqueWrapper {
  _embedded: {
    marques: Marque[];
  };
}