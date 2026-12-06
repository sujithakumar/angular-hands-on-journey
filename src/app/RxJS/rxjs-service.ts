import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { ajax } from 'rxjs/ajax';
import { USERS } from '../HelperFiles/interfaces';
import { AsyncSubject, BehaviorSubject, Observable, ReplaySubject, Subject } from 'rxjs';

@Service()
export class RxjsService {
    // private BASE_URL = 'https://jsonplaceholder.typicode.com/users';
    private BASE_URL = 'https://jsonplaceholder.typicode.com/posts';
    _http = inject(HttpClient);

    getPosts() {
        return ajax(
            this.BASE_URL
        );
    }

    getPostsHttp() {
        return this._http.get<USERS[]>(this.BASE_URL);
    }

    getUsersWithID(id: number) {
        return this._http.get(`${this.BASE_URL}/${id}`);

    }
    getPostsWithID(id: number) {
        return this._http.get(`${this.BASE_URL}/${id}`);
    }


    mathFn() {
        return Math.floor(Math.random() * 10);
    }

    emitValue = 0;
    private subject$ = new Subject<number>();
    private behavior$ = new BehaviorSubject<number>(99);
    private replay$ = new ReplaySubject<number>(3);
    private async$ = new AsyncSubject<number>();

    setSubject(): void {
        this.emitValue = this.mathFn();
        this.subject$.next(this.emitValue);
    }

    getSubject$(): Observable<number> {
        return this.subject$.asObservable();
    }

    setBSubject(): void {
        this.emitValue = this.mathFn();
        this.behavior$.next(this.emitValue);
    }

    getBSubject$(): Observable<number> {
        return this.behavior$.asObservable();
    }

    setRSubject(): void {
        this.emitValue = this.mathFn();
        this.replay$.next(this.emitValue);
    }

    getRSubject$(): Observable<number> {
        return this.replay$;
    }


    setASubject(): void {
        this.emitValue = this.mathFn();
        this.async$.next(this.emitValue);
    }

    completeASub() {
        this.async$.complete(); // required to emit the last value
    }

    getASubject$(): Observable<number> {
        return this.async$.asObservable();
    }


}
