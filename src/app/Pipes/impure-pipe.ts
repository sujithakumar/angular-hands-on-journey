import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'impure',
  pure: false,
})
export class ImpurePipe implements PipeTransform {
  transform(value: number[], ...args: any[]): any {
    console.log("ImPure Pipe executed!!!")
    return value.join(', ');
  }
}
