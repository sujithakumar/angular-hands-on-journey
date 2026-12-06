import { Component, inject, input, signal } from '@angular/core';
import { RxjsService } from '../rxjs-service';
import { Subscription } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-subcomp2',
  styleUrl: './subcomp2.scss',
  templateUrl: './subcomp2.html',
})
export class Subcomp2 {
  value = signal(0);
  mode = input<string>('');
  service = inject(RxjsService);
  subscription?: Subscription;

  ngOnInit() {
    this.onSubscribe();
  }

  onSubscribe() {

    switch (this.mode()) {
      case 'Subject':
        this.subscription = this.service.getSubject$().subscribe(value => {
          this.value.set(value);
        });
        break;
      case 'Behavior Subject':
        this.subscription = this.service.getBSubject$().subscribe(value => {
          this.value.set(value);
        });
        break;
      case 'Replay Subject':
        this.subscription = this.service.getRSubject$().subscribe(value => {
          this.value.set(value);
        });
        break;
      case 'Async Subject':
        this.subscription = this.service.getASubject$().subscribe(value => {
          this.value.set(value);
        });
        break;

    }
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }
}
