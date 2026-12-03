import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { EMPTY } from 'rxjs';

@Component({
  imports: [CommonModule],
  selector: 'app-empty',
  styleUrl: './empty.scss',
  templateUrl: './empty.html',
})
export class Empty {

  generateEmpty() {
    EMPTY.subscribe({
      next: value => console.log(value),
      complete: () => console.log('Completed')
    });
  }
}
