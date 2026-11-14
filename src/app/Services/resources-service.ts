import { HttpClient } from '@angular/common/http';
import { Injectable, inject, resource } from '@angular/core';
import { USERS } from '../HelperFiles/interfaces';
import { rxResource } from '@angular/core/rxjs-interop';

@Injectable({
    providedIn: 'root'
})
export class ResourcesService {
    private readonly BASE_URL = 'https://fake-store-api.mock.beeceptor.com';
    private _http = inject(HttpClient);
    private usersAPI = "/api/users";
    private newURL = `${this.BASE_URL}${this.usersAPI}`;

    getAllusers() {
        return this._http.get<USERS[]>(this.newURL);
    }

    rxResourceData = rxResource({
         stream: () => this.getAllusers()
    });

    resourceData = resource({
        loader: () => fetch(this.newURL).then(
            res => res.json() as Promise<USERS[]>
        )
    });
}