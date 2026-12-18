import { createFeatureSelector, createSelector } from "@ngrx/store";
import { ICounter } from "./counter.state";


export const selectCounterState = createFeatureSelector<ICounter>('counter');

// export const selectCounterValue = createSelector(
//   selectCounterState,
//   (state) => state.COUNTER
// );


export const selectCounterValue = createFeatureSelector<number>('counter');


