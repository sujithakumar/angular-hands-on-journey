
import { Component, signal } from '@angular/core';
import {
  AsyncSubject,
  BehaviorSubject,
  ReplaySubject,
  Subject,
  Subscription,
} from 'rxjs';

type SubjectKind = 'Subject' | 'BehaviorSubject' | 'ReplaySubject' | 'AsyncSubject';

@Component({
  selector: 'app-simple-subject',
  styleUrl: './simple-subject.scss',
  templateUrl: './simple-subject.html',
})
export class SimpleSubject {
  selectedKind = signal<SubjectKind>('Subject');

  sub1Logs = signal<string[]>([]);
  sub2Logs = signal<string[]>([]);
  statusMessage = signal<string>('Ready. Click "Run 10, 20, 30 + Late Sub 2" to start.');

  private subject:
    | Subject<number>
    | BehaviorSubject<number>
    | ReplaySubject<number>
    | AsyncSubject<number> = new Subject<number>();

  private sub1?: Subscription;
  private sub2?: Subscription;

  selectKind(kind: SubjectKind): void {
    this.selectedKind.set(kind);
    this.resetExperiment();
  }

  resetExperiment(): void {
    this.sub1?.unsubscribe();
    this.sub2?.unsubscribe();
    this.sub1Logs.set([]);
    this.sub2Logs.set([]);

    switch (this.selectedKind()) {
      case 'Subject':
        this.subject = new Subject<number>();
        break;
      case 'BehaviorSubject':
        this.subject = new BehaviorSubject<number>(0);
        break;
      case 'ReplaySubject':
        this.subject = new ReplaySubject<number>(2);
        break;
      case 'AsyncSubject':
        this.subject = new AsyncSubject<number>();
        break;
    }

    this.statusMessage.set(`Created fresh ${this.selectedKind()}.`);
  }

  runExperiment(): void {
    this.resetExperiment();

    // 1. Subscribe Sub 1 first
    this.sub1 = this.subject.subscribe({
      next: (val) => this.sub1Logs.update((list) => [...list, `val: ${val}`]),
      complete: () => this.sub1Logs.update((list) => [...list, 'COMPLETED']),
    });

    // 2. Emit 10, 20, 30
    this.subject.next(10);
    this.subject.next(20);
    this.subject.next(30);

    // 3. Subscribe Sub 2 after 10, 20, 30 have been emitted
    this.sub2 = this.subject.subscribe({
      next: (val) => this.sub2Logs.update((list) => [...list, `val: ${val}`]),
      complete: () => this.sub2Logs.update((list) => [...list, 'COMPLETED']),
    });

    this.statusMessage.set(
      'Emitted 10, 20, 30 with Sub 1 active, then subscribed Sub 2.'
    );
  }

  emitNext(value: number): void {
    this.subject.next(value);
    this.statusMessage.set(`Called .next(${value}).`);
  }

  completeStream(): void {
    this.subject.complete();
    this.statusMessage.set('Called .complete().');
  }
}