import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { ICreatePayLoad, ITodo, ITodoState } from '../Store/todos.state';
import { Observable } from 'rxjs';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Service()
export class TodoService {

    //private readonly API_URL = 'https://jsonplaceholder.typicode.com/todos';

    private readonly API_URL = 'http://localhost:3000/TODOS';

    http$ = inject(HttpClient);

    getTodos(): Observable<ITodo[]> {
        return this.http$.get<ITodo[]>(this.API_URL);
    }

    createTodo(payload: ICreatePayLoad): Observable<ITodo> {
        return this.http$.post<ITodo>(this.API_URL, payload);
    }

    updateTodo(id: number, payload: ICreatePayLoad): Observable<ITodo> {
        return this.http$.put<ITodo>(`${this.API_URL}/${id}`, payload);
    }

    deleteTodo(id:number): Observable<ITodo>{
        return this.http$.delete<ITodo>(`${this.API_URL}/${id}`);
    }



}


