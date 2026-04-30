import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor() {
    console.log('Product Service Called.!!!');
  }

  getProducts() {
    return [
      {
        id: 1,
        name: 'Mobile',
        price: 1333,
      },
      {
        id: 2,
        name: 'Tablet',
        price: 2333,
      },
      {
        id: 3,
        name: 'Watch',
        price: 333,
      },
      {
        id: 4,
        name: 'Laptop',
        price: 5333,
      },
    ];
  }
}
