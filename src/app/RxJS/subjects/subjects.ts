import { Component, inject } from '@angular/core';
import { RxjsService } from '../rxjs-service';
import { Subject } from 'rxjs';
import { Subcomp1 } from '../subcomp1/subcomp1';
import { Subcomp2 } from '../subcomp2/subcomp2';
import { Subcomp3 } from '../subcomp3/subcomp3';


@Component({
  imports: [Subcomp1, Subcomp2, Subcomp3],
  selector: 'app-subjects',
  styleUrl: './subjects.scss',
  templateUrl: './subjects.html',
})
export class Subjects {

  rxjsService = inject(RxjsService);
  mode = '';
  initialValue = 0;
  emittedValue = 0;


  constructor() {
    this.resetAll();
  }

  resetAll() {
    this.mode = '';
    this.initialValue = 0;
  }

  generateSubject() {
    this.resetAll();
    this.mode = 'Subject';
    this.rxjsService.setSubject();
    this.emittedValue = this.rxjsService.emitValue;
  }

  generateBehviorSubject() {
    this.resetAll();
    this.mode = 'Behavior Subject';
    this.rxjsService.setBSubject();
    this.emittedValue = this.rxjsService.emitValue;
  }

   generateReplaySubject() {
    this.resetAll();
    this.mode = 'Replay Subject';
    this.rxjsService.setRSubject();
    this.emittedValue = this.rxjsService.emitValue;
  }

   generateAsyncSubject() {
    this.resetAll();
    this.mode = 'Async Subject';
    this.rxjsService.setASubject();
    this.emittedValue = this.rxjsService.emitValue;
  }

}