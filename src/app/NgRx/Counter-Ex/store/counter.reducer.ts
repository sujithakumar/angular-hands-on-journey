import { createReducer, on } from "@ngrx/store";
import { decrement, increment, reset, useCustomvalue } from "./counter.action";


export const initialState = 0;

export const counterReducer = createReducer(initialState,
    on(increment, (state) => state + 1),
    on(decrement, (state) => state - 1),
    on(reset, () => 0),
    on(useCustomvalue, (state,action) => state = action.customValue)
);
