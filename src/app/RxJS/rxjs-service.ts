import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { ajax } from 'rxjs/ajax';
import { USERS } from '../HelperFiles/interfaces';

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

    getPostsHttp(){
        return this._http.get<USERS[]>(this.BASE_URL);
    }

    getUsersWithID(id :number){
        return this._http.get(`${this.BASE_URL}/${id}`);

    }
     getPostsWithID(id :number){
        return this._http.get(`${this.BASE_URL}/${id}`);
    }
}
