import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { CustomPipe } from '../custom-pipe';
import { CustomDatePipe } from '../custom-date-pipe';
import { PurePipe } from '../pure-pipe';
import { ImpurePipe } from '../impure-pipe';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [CommonModule, CustomPipe, CustomDatePipe, PurePipe, ImpurePipe],
  selector: 'app-custom',
  styleUrl: './custom.scss',
  templateUrl: './custom.html',
})
export class Custom implements OnInit {

  showPureImpureBlock = signal(false);
  showDateBlock = signal(false);
  showbasicBlock = signal(false);

  mobileNumber = 1234567890;

  mobileNull = null;

  currentDate: Date = new Date();

  arrayFromComp_Pure = [1, 2, 3, 4, 5, 6];
  arrayFromComp_ImPure = [1, 2, 3, 4, 5, 6];

  pipeValue: any;
  reLoad: any;
  pageNumber: any;
  devices: string[] = [];


  constructor(private activated: ActivatedRoute) {

  }

  ngOnInit(): void {


    // this.pipeValue = this.activated.snapshot.queryParams['pipe'];

    // this.activated.queryParamMap.subscribe(params=>{
    //   this.pipeValue = params.get('pipe');
    //   this.reLoad = params.get('reLoad');
    //   this.pageNumber = params.get('pageNumber');
    // })

    // this.activated.queryParams.subscribe(x=>{
    //   this.pipeValue = x['pipe'];
    // });

    this.activated.queryParamMap.subscribe(params => {
        this.devices = params.getAll('displayOn');
    })

    this.activated.params.subscribe(x => {
      const option = x['option'];
      this.showPureImpureBlock.update(() => option === 'pure');
      this.showDateBlock.update(() => option === 'date');
      this.showbasicBlock.update(() => option === 'basic');
    })
  }


  pushValFromComponent() {
    console.log("triggered pushValFromComponent method");
    // this.arrayFromComp.push(10);
    // this.arrayFromComp = [...this.arrayFromComp, 10];
    //this.arrayFromComp_Pure[6] = 10;
  }

}
