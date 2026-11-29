import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pure',
})
export class PurePipe implements PipeTransform {
  transform(value: number[], ...args: any[]): any {
    console.log("Pure Pipe executed!!!");
    return value.join(', ');
  }
}
