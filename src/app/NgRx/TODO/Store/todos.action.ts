import { createAction, props } from "@ngrx/store";
import { ICreatePayLoad, ITodo, ITodoState } from "./todos.state";



export const loadTodos = createAction('[Todo] Load all Todos');
export const loadTodosSuccess = createAction('[Todo] Load todos success', props<{ todos: ITodo[] }>());
export const loadTodoFailure = createAction('[Todo] Load todos failure', props<{ error: any }>());

export const createTodo = createAction('[Todo] Create Todo', props<{ payload: ICreatePayLoad }>());
export const createTodoSuccess = createAction('[Todo] Create Todo success - response', props<{ todo: ITodo }>());
export const createTodoFailure = createAction('[Todo] Create Todo failure', props<{ error: any }>());

export const updateTodo = createAction('[Todo] Update Todo', props<{ id: number, payload: ICreatePayLoad }>());
export const updateTodoSuccess = createAction('[Todo] Update Todo Success -response', props<{ todo: ITodo }>());
export const updateTodoFailure = createAction('[Todo] Update Todo failure', props<{ error: any }>());

export const deleteTodo = createAction('[Todo] Delete Todo', props<{id:number}>());
export const deleteTodoSuccess = createAction('[Todo] Delete Todo Success -response', props<{ todo: ITodo }>());
export const deleteTodoFailure = createAction('[Todo] Delete Todo failure', props<{ error: any }>());
