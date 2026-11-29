import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'custom',
})
export class CustomPipe implements PipeTransform {

  transform(value: any, ...args: any[]): any {
    let returnValue = '';
    if (value === null || value === undefined || value === ' ') {
      returnValue = 'N/A';
    } else {
      returnValue = value ? '+91 ' + value : value;
    }
    return returnValue;
  }

}
