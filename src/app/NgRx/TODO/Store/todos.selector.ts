import { createFeatureSelector, createSelector } from "@ngrx/store";
import { ITodoState } from "./todos.state";


export const selectTodoState = createFeatureSelector<ITodoState>('todos');

export const selectTodo = createSelector(
    selectTodoState,
    state => state?.todo ?? []
);