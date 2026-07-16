import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { NgForm } from '@angular/forms';
import { Subscription } from 'rxjs';

import { Profile } from '../profile-model';
import { ProfileService } from '../profile.service';

@Component({
  selector: 'app-profile-form',
  standalone: false,
  templateUrl: './profile-form.component.html',
  styleUrl: './profile-form.component.css',
})
export class ProfileFormComponent implements OnInit, OnDestroy {
  profile: Profile;
  originalProfile: Profile;
  editMode = false;

  subscription: Subscription;

  colors: string[] = ['red', 'blue', 'yellow', 'green', 'purple', 'orange'];

  constructor(private profileService: ProfileService, 
    private router: Router,
    private route: ActivatedRoute,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.route.params.subscribe(
      (params: Params) => {
        const id = params['id'];
        if (id === undefined || id === null) {
          this.editMode = false;
          return;
        }

        //asyncronous retrieval process
        this.profileService.getProfile(id);
        this.subscription = this.profileService.profileRetrievedEvent.subscribe(
          (retrievedProfile: Profile) => {
            this.originalProfile = retrievedProfile;
            if (!this.originalProfile) {
              return;
            }

            this.editMode = true;
            this.profile = JSON.parse(JSON.stringify(this.originalProfile));
            this.changeDetectorRef.detectChanges();
          }
        );

        /*this.originalProfile = this.profileService.getProfile(id);
        if (this.originalProfile === undefined || this.originalProfile === null) {
          return;
        }

        this.editMode = true;
        this.profile = JSON.parse(JSON.stringify(this.originalProfile));
        */
      }
    );
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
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
