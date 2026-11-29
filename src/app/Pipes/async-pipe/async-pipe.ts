import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { interval, Observable, of } from 'rxjs';

@Component({
  imports: [CommonModule],
  selector: 'app-async-pipe',
  styleUrl: './async-pipe.scss',
  templateUrl: './async-pipe.html',
})
export class AsyncPipe {

  hardcodedObservable = of(['Apple', 'Mango', 'Banana', 'Strawberry']);
  timer$: any;
  Users: Observable<any[]> = of([
    { id: 1, name: 'John', role: 'Developer' },
    { id: 2, name: 'David', role: 'Tester' },
    { id: 3, name: 'Sarah', role: 'Manager' }
  ]);


  constructor() {
    this.timer$ = interval(1000);
  }

}
