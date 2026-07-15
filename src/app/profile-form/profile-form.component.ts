import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { NgForm } from '@angular/forms';

import { Profile } from '../profile-model';
import { ProfileService } from '../profile.service';

@Component({
  selector: 'app-profile-form',
  standalone: false,
  templateUrl: './profile-form.component.html',
  styleUrl: './profile-form.component.css',
})
export class ProfileFormComponent {
  profile: Profile;
  originalProfile: Profile;
  editMode = false;

  colors: string[] = ['red', 'blue', 'yellow', 'green', 'purple', 'orange'];

  constructor(private profileService: ProfileService, 
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.params.subscribe(
      (params: Params) => {
        const id = params['id'];
        if (id === undefined || id === null) {
          this.editMode = false;
          return;
        }

        this.originalProfile = this.profileService.getProfile(id);
        if (this.originalProfile === undefined || this.originalProfile === null) {
          return;
        }

        this.editMode = true;
        this.profile = JSON.parse(JSON.stringify(this.originalProfile));

        // Allow getProfile() to retrieve from server asynchronously
      }
    );
  }

  onSubmit(form: NgForm) {

    const value = form.value;
    const newProfile = new Profile(
      null, value.firstName, value.middleName, value.lastName, value.nickName,
      value.hobby, value.color, value.food, value.chickenJoke,
      value.greenFlag, value.redFlag, value.mathProblem);

    console.log(newProfile);

    if (this.editMode) {
      this.profileService.updateProfile(this.originalProfile, newProfile);
    }
    else {
      this.profileService.addProfile(newProfile);
    }

    this.router.navigate(['list']);
  }
}
