import { Routes } from '@angular/router';
import { TodoComponent } from './compenent/todo/todo.component';



export const routes: Routes = [
  { path: '', component: TodoComponent },

  { path: '**', redirectTo: '' },
  { path: 'todo', component: TodoComponent }
];  
