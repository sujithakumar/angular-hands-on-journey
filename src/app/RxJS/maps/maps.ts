import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { concatMap, exhaustMap, filter, interval, map, mergeMap, switchMap, take } from 'rxjs';
import { RxjsService } from '../rxjs-service';

@Component({
  imports: [CommonModule],
  selector: 'app-maps',
  styleUrl: './maps.scss',
  templateUrl: './maps.html',
})
export class Maps {
  operator: string = 'map';
  apiService = inject(RxjsService);
  outData = signal<any[]>([]);


  userIds = interval(10).pipe(
    filter(val => val % 2 == 0 && val > 0),
    take(5)
  );

  postIds = interval(1).pipe(
    filter(val => val > 0),
    take(5)
  );

  refreshtable() {
    this.outData.set([]);
  }

  fetchMapResults() {
    this.operator = 'map';
    console.log("****************************MAP**************************");
    console.log("****************************MAP**************************");
    console.log("****************************MAP**************************");
    // this.userIds.pipe(
    //   map(id => {
    //     return this.apiService.getUsersWithID(id);
    //   })
    // ).subscribe(data => {
    //   data.subscribe(item => {
    //     //update signal 
    //     this.outData.update(currentData => [
    //       ...currentData,
    //       item
    //     ]);
    //     console.log(item);
    //   })
    // })


    this.postIds.pipe(
      map(id => {
        return this.apiService.getPostsWithID(id);
      })
    ).subscribe(data => {
      data.subscribe(post => {
        this.outData.update(currentData => [...currentData, post]);
        console.log(post);
      })
    });

  }


  fetchConcatMapResults() {
    this.operator = 'Concat Map';
    console.log("****************************CONCAT MAP**************************");
    console.log("****************************CONCAT MAP**************************");
    console.log("****************************CONCAT MAP**************************");

    // this.userIds.pipe(
    //   concatMap(id => {
    //     return this.apiService.getUsersWithID(id);
    //   })
    // ).subscribe(data => {
    //   //update signal 
    //   this.outData.update(currentData => [
    //     ...currentData,
    //     data
    //   ]);
    //   console.log(data);
    // })

    this.postIds.pipe(
      concatMap(id => {
        return this.apiService.getPostsWithID(id);
      })
    ).subscribe(post => {
      this.outData.update(currentData => [...currentData, post]);
      console.log(post);
    });

  }

  fetchMergeMapResults() {
    this.operator = 'Merge Map';
    console.log("****************************MERGE MAP**************************");
    console.log("****************************MERGE MAP**************************");
    console.log("****************************MERGE MAP**************************");
    // this.userIds.pipe(
    //   mergeMap(id => {
    //     return this.apiService.getUsersWithID(id);
    //   })
    // ).subscribe(data => {
    //   //update signal 
    //   this.outData.update(currentData => [
    //     ...currentData,
    //     data
    //   ]);
    //   console.log(data);
    // })

    this.postIds.pipe(
      mergeMap(id => {
        return this.apiService.getPostsWithID(id);
      })
    ).subscribe(post => {
      this.outData.update(currentData => [...currentData, post]);
      console.log(post);
    });

  }


  fetchSwitchMapResults() {
    this.operator = 'Switch Map';
    console.log("****************************SWITCH MAP**************************");
    console.log("****************************SWITCH MAP**************************");
    console.log("****************************SWITCH MAP**************************");
    // this.userIds.pipe(
    //   switchMap(id => {
    //     return this.apiService.getUsersWithID(id);
    //   })
    // ).subscribe(data => {
    //   //update signal 
    //   this.outData.update(currentData => [
    //     ...currentData,
    //     data
    //   ]);
    //   console.log(data);
    // })

    this.postIds.pipe(
      switchMap(id => {
        return this.apiService.getPostsWithID(id);
      })
    ).subscribe(post => {
      this.outData.update(currentData => [...currentData, post]);
      console.log(post);
    });

  }


  fetchExhaustMapResults() {
    this.operator = 'Exhaust Map';
    console.log("****************************EXHAUST MAP**************************");
    console.log("****************************EXHAUST MAP**************************");
    console.log("****************************EXHAUST MAP**************************");
    // this.userIds.pipe(
    //   exhaustMap(id => {
    //     return this.apiService.getUsersWithID(id);
    //   })
    // ).subscribe(data => {
    //   //update signal 
    //   this.outData.update(currentData => [
    //     ...currentData,
    //     data
    //   ]);
    //   console.log(data);
    // })

    this.postIds.pipe(
      exhaustMap(id => {
        return this.apiService.getPostsWithID(id);
      })
    ).subscribe(post => {
      this.outData.update(currentData => [...currentData, post]);
      console.log(post);
    });


  }


}
