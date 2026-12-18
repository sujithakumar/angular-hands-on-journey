import { Component, inject, signal } from '@angular/core';
import { CounterService } from '../services/counter-service';
import { Store } from '@ngrx/store';
import { selectCounterValue } from '../store/counter.selector';

@Component({
  imports: [],
  selector: 'app-admin',
  styleUrl: './admin.scss',
  templateUrl: './admin.html',
})
export class Admin {

  private store = inject(Store);
  counter = this.store.selectSignal(selectCounterValue);

}
