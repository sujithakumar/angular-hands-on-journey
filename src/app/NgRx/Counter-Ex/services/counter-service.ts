import { Service, signal } from '@angular/core';

@Service()
export class CounterService {

    counter$ = signal<number>(0);

    get counter(){
        return this.counter$();
    }
    set counter(inp){
      this.counter$.set(inp);
    }

}
