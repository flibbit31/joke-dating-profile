import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

import { Profile } from '../profile-model';

@Component({
  selector: 'app-profile-form',
  standalone: false,
  templateUrl: './profile-form.component.html',
  styleUrl: './profile-form.component.css',
})
export class ProfileFormComponent {
  profile: Profile;

  colors: string[] = ['red', 'blue', 'yellow', 'green', 'purple', 'orange'];

  onSubmit(form: NgForm) {
    console.log(form.value);
  }
}
