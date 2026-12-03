import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { EMPTY, from, generate, of, range, toArray } from 'rxjs';
import { RxjsService } from '../rxjs-service';

@Component({
  imports: [CommonModule],
  selector: 'app-operators',
  styleUrl: './operators.scss',
  templateUrl: './operators.html',
})
export class Operators {
  ofData = of(1, 2, 3, 4, 5);
  fromData = from([10, 11, 12, 'sujitha', 'test']);
  rangeData = range(100, 5);

  items$: any;
  fromItems$: any;
  rangeItems$: any;

  ngOnInit(): void {
  }

  generateOf() {
    this.items$ = this.ofData.pipe(toArray());
    this.ofData.subscribe(x => {
      console.log(x);
    })
  }

  generateFrom() {
    this.fromItems$ = this.fromData.pipe(toArray());
    this.fromData.subscribe(x => {
      console.log(x);
    });

    from(Promise.resolve('Success'))
      .subscribe(console.log);
  }

  generateRange() {
    this.rangeItems$ = this.rangeData.pipe(toArray());
    this.rangeData.subscribe(console.log)
  }




}
