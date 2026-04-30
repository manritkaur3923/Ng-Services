import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductService } from './services/product-service';
import { Header } from './components/header/header';
import { Counter } from './services/counter';
import { AddStudent } from './components/add-student/add-student';
import { ManageStudents } from './components/manage-students/manage-students';

@Component({
  selector: 'app-root',
  imports: [Header, AddStudent, ManageStudents],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  productData: any = signal('');
  constructor(private productSerivce: ProductService) {}
  ngOnInit() {
    let data = this.productSerivce.getProducts();
    console.log(data);
    this.productData.set(data);
  }

  counterService = inject(Counter);
}
