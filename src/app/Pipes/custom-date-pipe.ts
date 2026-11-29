import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'customDate',
})
export class CustomDatePipe implements PipeTransform {

  private DatePipe = new DatePipe('en-US');

  transform(value: any, ...args: any[]): any {
    let returnValue: any;

    if (value === null || value === undefined || value === ' ') {
      returnValue = 'N/A';
    } else {
      returnValue = this.DatePipe.transform(value, args[0]);
    }

    return returnValue;
  }

}
