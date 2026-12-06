import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Observable, Subject, timer } from 'rxjs';
import { RxjsService } from '../rxjs-service';

@Component({
  imports: [CommonModule],
  selector: 'app-observables',
  styleUrl: './observables.scss',
  templateUrl: './observables.html',
})
export class Observables {

  type = 'Observable';
  observable: any;
  data: any[] = [];
  observer: any;
  timer$ = timer(100, 200);//(waits 100ms, then emits every 200ms)
  subscription: any;
  hot: any;
  cold: any;
  service = inject(RxjsService);
  hotResult: number[] = [];
  coldResult: number[] = [];
  private cdr = inject(ChangeDetectorRef);



  constructor() {
    this.observable = new Observable(observer => {
      observer.next('First');
      observer.next('Second');
      observer.complete();
    });
    // HOT Observable
    this.hot = new Subject<number>();
    this.generateHotCold();
  }

  

  startSubscription() {
    this.type = "Begin - subscription"
    this.data = [];
    this.subscription = this.timer$.subscribe((value) => {
      this.data.push(value);
      console.log(value);
    });
  }

  stopSubscription() {
    this.type = "End - subscription";
    this.data = [];
    setTimeout(() => {
      this.subscription.unsubscribe();
      console.log('Unsubscribed!');
    }, 500);
  }

  generateObservables() {
    this.type = "Observable - Regular"
    this.data = [];
    this.observable.subscribe((values: any) => {
      this.data.push(values);
      console.log(values);
    })
  }

  generateHotCold() {

    // COLD Observable
    this.cold = new Observable((observer) => {
      observer.next(this.service.mathFn());
    });

    // Emit after a small delay
    setTimeout(() => {
      this.hot.next(this.service.mathFn());
    }, 100);
  }

  getHotObs() {
    this.hot.subscribe((data: any) => {
     this.hotResult.push(data);
    });
  }

  getColdObs() {
    this.cold.subscribe((data: any) => {
        this.coldResult.push(data);
    });
  }


}
