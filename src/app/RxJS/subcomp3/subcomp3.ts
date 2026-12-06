import { Component, inject, input, signal } from '@angular/core';
import { RxjsService } from '../rxjs-service';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-subcomp3',
  styleUrl: './subcomp3.scss',
  templateUrl: './subcomp3.html',
})
export class Subcomp3 {
 value = signal<number[]>([]);
 finalValue = signal(0);
  mode = input<string>('');
  service = inject(RxjsService);
  subscription?: Subscription;

  ngOnInit() {
    this.onSubscribe();
  }

  onSubscribe() {
    let PushVal: number[] = [];
    switch (this.mode()) {
      case 'Subject':
        this.subscription = this.service.getSubject$().subscribe(value => {
          PushVal.push(value); 
          this.finalValue.set(value);
        });
        break;
      case 'Behavior Subject':
        this.subscription = this.service.getBSubject$().subscribe(value => {
          PushVal.push(value);
          this.finalValue.set(value);
        });
        break;
      case 'Replay Subject':
        this.subscription = this.service.getRSubject$().subscribe(value => {
          PushVal.push(value);
          this.finalValue.set(value);
        });
        break;
      case 'Async Subject':
        this.service.completeASub();
        this.subscription = this.service.getASubject$().subscribe(value => {
          PushVal.push(value);
          this.finalValue.set(value);
        });
        break;

    }
     console.log("Current Mode  ",this.mode());
     console.log("Last emitted value  ",this.service.emitValue);
     console.log(PushVal);
     this.value.set(PushVal);
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }
}
