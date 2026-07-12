import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ProfileFormComponent } from './profile-form/profile-form.component';
import { ProfileListComponent } from './profile-list/profile-list.component';
//import { ProfileViewComponent } from './profile-view/profile-view.component';

const routes: Routes = [
  {path: 'list', component: ProfileListComponent, children: [
    //{path: ':id', component: ProfileViewComponent}
  ] },
  {path: 'profile', component: ProfileFormComponent, children: [
    {path: ':id', component: ProfileFormComponent}
  ] }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
