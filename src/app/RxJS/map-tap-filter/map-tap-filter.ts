import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RxjsService } from '../rxjs-service';
import { filter, map, of, range, take, tap } from 'rxjs';

@Component({
  imports: [CommonModule],
  selector: 'app-map-tap-filter',
  styleUrl: './map-tap-filter.scss',
  templateUrl: './map-tap-filter.html',
})
export class MapTapFilter {

  rxjsService = inject(RxjsService);
  dummySource$ = of('Hello World!! Welcome!');
  numberSource$ = range(10, 30);
  users: any;
  mapOut: any;
  tapOut: any;
  userNames: any[] = [];
  filteredresult: any[] = [];
  filteredNames: any[] = [];
  filteredItems: any;
  takenItems :any[] = [];

  TestTap() {

    this.dummySource$.pipe(
      tap(data => {
        console.log("from tap:  ", data);
        return data.toUpperCase();
      })
    ).subscribe(modifiedDataStream => {
      console.log("updated value==> ", modifiedDataStream)
    });

    //api request
    this.rxjsService.getPostsHttp().pipe(
      tap((data: any[]) => {
        console.log(data);
        return data.toString();
      })
    ).subscribe(data => {
      this.users = data;
    })

  }


  TestMap() {
    this.dummySource$.pipe(
      map(data => {
        return data.toUpperCase();
      })
    ).subscribe(modifiedDataStream => {
      console.log("updated value==> ", modifiedDataStream);
      this.mapOut = modifiedDataStream;
    });

    //api request
    this.rxjsService.getPostsHttp().pipe(
      map((data: any[]) => {
        return data.map(user => ({
          ...user,
          name: user.name.toUpperCase()
        }));
      })
    ).subscribe(data => {
      this.userNames = data;
    })
  }

  TestFilter() {
    this.numberSource$.pipe(
      filter(data => data > 25)
    ).subscribe(x => {
      this.filteredresult.push(x);
    });
  }

  TestTake(){
    this.numberSource$.pipe(
      filter(data => data%2 == 0),
      take(5)
    ).subscribe(x=>{
      console.log(x);
      this.takenItems.push(x);
    })
  }

}
