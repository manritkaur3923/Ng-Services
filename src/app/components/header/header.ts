import { Component, inject } from '@angular/core';
import { Counter } from '../../services/counter';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  counterService = inject(Counter);
}
