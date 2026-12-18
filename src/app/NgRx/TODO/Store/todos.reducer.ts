import { createReducer, on } from "@ngrx/store";
import { ITodoState } from "./todos.state";
import * as TODO_ACTIONS from './todos.action';


export const initialState: ITodoState = {
    todo: []
}

export const todoReducer = createReducer(initialState,
    on(TODO_ACTIONS.loadTodos, state => state),
    on(TODO_ACTIONS.loadTodosSuccess, (state, { todos }) => ({
        ...state,
        todo: todos,
    })),
    on(TODO_ACTIONS.loadTodoFailure, state => state),

    on(TODO_ACTIONS.createTodo, state => state),
    on(TODO_ACTIONS.createTodoSuccess, (state, { todo }) => ({
        ...state,
        todo: [...state.todo, todo]
    })),
    on(TODO_ACTIONS.createTodoFailure, state => state),

    on(TODO_ACTIONS.updateTodo, (state) => state),
    on(TODO_ACTIONS.updateTodoSuccess, (state, { todo }) => ({
        ...state,
        todo: state.todo.map((item) => item.id === todo.id ? { ...item, ...todo } : item)
    })),
    on(TODO_ACTIONS.updateTodoFailure, (state, { error }) => {
        console.error('Update todo failed:', error);
        return state;
    }),

    on(TODO_ACTIONS.deleteTodo, (state => state)),
    on(TODO_ACTIONS.deleteTodoSuccess, (state,{todo})=>({
        ...state,
        todo: state.todo.filter(item => item.id != todo.id)
    }))

)