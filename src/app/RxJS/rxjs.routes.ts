import { Routes } from "@angular/router";
import { RxjsHome } from "./rxjs-home/rxjs-home";
import { Operators } from "./operators/operators";
import { AjaxOperations } from "./ajax-operations/ajax-operations";
import { TimeBased } from "./time-based/time-based";
import { Empty } from "./empty/empty";
import { MapTapFilter } from "./map-tap-filter/map-tap-filter";
import { Maps } from "./maps/maps";
import { Filters } from "./filters/filters";
import { Observables } from "./observables/observables";
import { Subjects } from "./subjects/subjects";
import { SimpleSubject } from "./simple-subject/simple-subject";


export const RXJS_ROUTES: Routes = [
    {
        path: 'operators',
        component: Operators,
        title:'RxJs-Operators'
    },
    {
        path: 'ajax',
        component: AjaxOperations,
        title:'RxJs-Ajax'
    },
    {
        path: 'time',
        component: TimeBased
    },
    {
        path: 'empty',
        component: Empty
    },
    {
        path: 'mtf',
        component: MapTapFilter
    },
    {
        path: 'map',
        component: Maps
    },
    {
        path: 'filter',
        component: Filters
    },
     {
        path: 'obs',
        component: Observables
    },
     {
        path: 'sub',
        component: Subjects
    },

]