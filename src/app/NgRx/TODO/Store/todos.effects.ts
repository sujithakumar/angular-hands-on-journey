import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { TodoService } from "../Services/todo-service";
import * as TODO_ACTIONS from './todos.action';
import { catchError, exhaustMap, map, mergeMap, of, concatMap } from "rxjs";
import { ITodo } from "./todos.state";
import { Store } from "@ngrx/store";
import { response } from "express";

@Injectable()
export class todoEffects {
    actions$ = inject(Actions);
    service = inject(TodoService);
    store = inject(Store);

    loadTodo$ = createEffect(() =>
        this.actions$.pipe(
            ofType(TODO_ACTIONS.loadTodos),
            mergeMap(() =>
                this.service.getTodos().pipe(
                    map((todos: ITodo[]) => TODO_ACTIONS.loadTodosSuccess({ todos })),
                    catchError((error) => of(TODO_ACTIONS.loadTodoFailure({ error })))
                )
            )
        )
    );


    createTodo$ = createEffect(() =>
        this.actions$.pipe(
            ofType(TODO_ACTIONS.createTodo),
            exhaustMap(({ payload }) =>
                this.service.createTodo(payload).pipe(
                    map((response: ITodo) => TODO_ACTIONS.createTodoSuccess({ todo: response })),
                    catchError((error) => of(TODO_ACTIONS.createTodoFailure({ error })))
                )
            )
        )
    );

    updateTodo$ = createEffect(() =>
        this.actions$.pipe(
            ofType(TODO_ACTIONS.updateTodo),
            concatMap(({ id, payload }) =>
                this.service.updateTodo(id, payload).pipe(
                    map((response: ITodo) =>
                        TODO_ACTIONS.updateTodoSuccess({
                            todo: { ...response, id: response.id ?? id },
                        })
                    ),
                    catchError((error) =>
                        of(TODO_ACTIONS.updateTodoFailure({ error }))
                    )
                )
            )
        )
    );

    deleteTodo$ = createEffect(()=>
        this.actions$.pipe(
            ofType(TODO_ACTIONS.deleteTodo),
            mergeMap(({id})=>
                this.service.deleteTodo(id).pipe(
                    map((response:ITodo)=>
                        TODO_ACTIONS.deleteTodoSuccess({
                            todo:{...response, id:response.id ?? id}
                        })
                    )
                )
            )
        )
    )

}