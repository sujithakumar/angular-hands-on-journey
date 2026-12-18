import { Component, inject, signal } from '@angular/core';
import { Admin } from '../admin/admin';
import { User } from '../user/user';
import { CounterService } from '../services/counter-service';
import { Observable } from 'rxjs';
import { Store, StoreConfig } from '@ngrx/store';
import { ICounter } from '../store/counter.state';
import { selectCounterValue } from '../store/counter.selector';
import { decrement, increment, reset } from '../store/counter.action';
import { CustomCounter } from '../custom-counter/custom-counter';

@Component({
  imports: [User, Admin, CustomCounter],
  selector: 'app-counter',
  styleUrl: './counter.scss',
  templateUrl: './counter.html',
})
export class Counter {



  private store = inject(Store);
  counter = this.store.selectSignal(selectCounterValue);


  increment() {
    this.store.dispatch(increment());
  }

  decrement() {
    this.store.dispatch(decrement());
  }

  reset() {
    this.store.dispatch(reset());
  }
}
