import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { generate, interval, timer } from 'rxjs';

@Component({
  imports: [CommonModule],
  selector: 'app-time-based',
  styleUrl: './time-based.scss',
  templateUrl: './time-based.html',
})
export class TimeBased {


  intervalData: any;

  generateInterval() {
    let sequence = interval(100);
    sequence.subscribe(console.log);
  }

  generateTimer() {
    let timer$ = timer(10000, 2000);
    timer$.subscribe(console.log)
  }

  generateGenerate() {
    const ids$ = generate({
      initialState: 10,
      condition: id => id <= 50,
      iterate: id => id + 10
    });

    ids$.subscribe(console.log)
  }
}
