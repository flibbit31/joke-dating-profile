import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ProfileFormComponent } from './profile-form/profile-form.component';

const routes: Routes = [
  //{path: 'list', component: null },
  {path: 'profile', component: ProfileFormComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
