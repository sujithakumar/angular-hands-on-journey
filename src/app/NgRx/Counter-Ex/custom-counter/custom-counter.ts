import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { useCustomvalue } from '../store/counter.action';

@Component({
  imports: [FormsModule],
  selector: 'app-custom-counter',
  styleUrl: './custom-counter.scss',
  templateUrl: './custom-counter.html',
})
export class CustomCounter {
  customValue: number = 0;
  store = inject(Store);

  useCustomNumber() {
    this.store.dispatch(useCustomvalue({
      customValue: this.customValue
    }))
  }
}
