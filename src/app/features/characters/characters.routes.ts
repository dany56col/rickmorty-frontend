import { Routes } from '@angular/router';
import {ListComponent} from './pages/list/list.component';
import {DetailComponent} from './pages/detail/detail.component';

export const CHARACTER_ROUTES: Routes = [

  {
    path: '',
    component: ListComponent
  },

  {
    path: ':id',
    component: DetailComponent
  }
]
