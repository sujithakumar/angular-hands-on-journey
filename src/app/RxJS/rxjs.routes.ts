import { Routes } from "@angular/router";
import { RxjsHome } from "./rxjs-home/rxjs-home";
import { Operators } from "./operators/operators";
import { AjaxOperations } from "./ajax-operations/ajax-operations";
import { TimeBased } from "./time-based/time-based";
import { Empty } from "./empty/empty";
import { MapTapFilter } from "./map-tap-filter/map-tap-filter";
import { Maps } from "./maps/maps";


export const RXJS_ROUTES: Routes = [
    {
        path: 'operators',
        component: Operators
    },
     {
        path: 'ajax',
        component: AjaxOperations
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

]