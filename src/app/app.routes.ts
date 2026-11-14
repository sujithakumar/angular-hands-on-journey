import { Routes } from '@angular/router';
import { DataBinding } from './data-binding/data-binding';
import { NoPage } from './no-page/no-page';
import { Signals } from './signals/signals';
import { NgStyleDirective } from './directives/Attribute-Directives/ng-style-directive/ng-style-directive';
import { SwitchDirective } from './directives/Structural-Directives/switch-directive/switch-directive';
import { User } from './user/user';
import { Parent } from './component-communication/parent/parent';
import { LifecycleHooks } from './component-communication/lifecycle-hooks/lifecycle-hooks';
import { Ang22 } from './component-communication/ang22/ang22';
import { Profile } from './profile/profile';
import { Employee } from './CRUD/employee/employee';
import { Create } from './CRUD/create/create';
import { Update } from './CRUD/update/update';
import { View } from './CRUD/view/view';
import { Resource } from './Resource-API/resource/resource';
import { NgClassDirective } from './directives/Attribute-Directives/ng-class-directive/ng-class-directive';
import { ForDirective } from './directives/Structural-Directives/for-directive/for-directive';
import { IfDirective } from './directives/Structural-Directives/if-directive/if-directive';
import { BuiltIn } from './Pipes/built-in/built-in';
import { AsyncPipe } from './Pipes/async-pipe/async-pipe';

export const routes: Routes = [

    { path: '', component: User }, //usually home or loginpage

    { path: '', redirectTo: 'User', pathMatch: 'full' },


    { path: 'login', component: User },
    { path: 'binding', component: DataBinding },
    { path: 'signal', component: Signals },

    { path: 'NgStyle-directive', component: NgStyleDirective },
    { path: 'NgClass-directive', component: NgClassDirective },
    { path: 'switchDir', component: SwitchDirective },
    { path: 'forDir', component: ForDirective },
    { path: 'ifDir', component: IfDirective },

    { path: 'parent-child', component: Parent },
    { path: 'hooks', component: LifecycleHooks },
    { path: 'profile', component: Profile },
    { path: 'ang22', component: Ang22 },

    { path: 'crud', component: Employee },
    { path: 'create', component: Create },
    { path: 'update/:id', component: Update },
    { path: 'view/:id', component: View },

    { path: 'resources', component: Resource },

    { path: 'built', component: BuiltIn },
    { path: 'asynPipe', component: AsyncPipe },



    { path: '**', component: NoPage }

];


