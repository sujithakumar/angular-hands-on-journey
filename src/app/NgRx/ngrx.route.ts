import { Routes } from "@angular/router";
import { Counter } from "./Counter-Ex/counter/counter";
import { Todo } from "./TODO/todo/todo";

export const NgRX_ROUTES: Routes = [
    {
        path:'counter',
        component: Counter
    },
    {
        path:'todo',
        component: Todo
    }
]