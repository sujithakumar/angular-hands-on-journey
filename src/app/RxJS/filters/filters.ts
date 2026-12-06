import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { filter, first, last, of, skip, take, takeLast, takeWhile } from 'rxjs';

@Component({
  imports: [CommonModule],
  selector: 'app-filters',
  styleUrl: './filters.scss',
  templateUrl: './filters.html',
})
export class Filters {

  inputItem = of(1, 0, 0, 2, 2, 3, 1, 1, 4, 4, 5, 9, 10, 19, 20, 8, 0, 3,);
  results: number[] = [];
  initialValue: number[] = [];

  constructor() {
    this.inputItem.subscribe((data: number) => this.initialValue.push(data));
  }

  filter() {
    this.results = [];
    this.inputItem
      .pipe(filter((data: number) => data > 6))
      .subscribe((data: number) => { this.results.push(data); });
  }

  skip() {
    this.results = [];
    this.inputItem
      .pipe(skip(5))
      .subscribe((data: number) => { this.results.push(data); });
  }

  take() {
    this.results = [];
    this.inputItem
      .pipe(take(5))
      .subscribe((data: number) => { this.results.push(data); });
  }

  takeLast() {
    this.results = [];
    this.inputItem
      .pipe(takeLast(5))
      .subscribe((data: number) => { this.results.push(data); });
  }

  first() {
    this.results = [];
    //returns first value in the array ie greater than 5
    this.inputItem
      .pipe(first(n => n > 5))
      .subscribe((data: number) => { this.results.push(data); });
  }

  last() {
    this.results = [];
    //returns last value in the array ie greater than 5
    this.inputItem
      .pipe(last(n => n > 5))
      .subscribe((data: number) => { this.results.push(data); });
  }

  takeWhile() {
    this.results = [];
    this.inputItem
      .pipe(takeWhile(n => n > 5))
      .subscribe((data: number) => { this.results.push(data); });
  }



}
