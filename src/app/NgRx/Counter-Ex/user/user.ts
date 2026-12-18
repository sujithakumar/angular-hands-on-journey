import { Component, inject, signal } from '@angular/core';
import { CounterService } from '../services/counter-service';
import { Store } from '@ngrx/store';
import { selectCounterValue } from '../store/counter.selector';

@Component({
  imports: [],
  selector: 'app-user',
  styleUrl: './user.scss',
  templateUrl: './user.html',
})
export class User {

  private store = inject(Store);
  counter = this.store.selectSignal(selectCounterValue);

}
