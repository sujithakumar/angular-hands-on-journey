import { createAction, props } from "@ngrx/store";
import { ICounter } from "./counter.state";


export const increment = createAction('[Counter] Increment');
export const decrement = createAction('[Counter] Decrement');
export const reset = createAction('[Counter] Reset');

export const useCustomvalue =
    createAction('[Counter] Use custom Value', props<
        { customValue: number }
    >());


    