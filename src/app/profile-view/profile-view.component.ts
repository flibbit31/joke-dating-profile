import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { Subscription } from 'rxjs';

import { Profile } from '../profile-model';
import { ProfileService } from '../profile.service';

@Component({
  selector: 'app-profile-view',
  standalone: false,
  templateUrl: './profile-view.component.html',
  styleUrl: './profile-view.component.css',
})
export class ProfileViewComponent implements OnInit, OnDestroy {
  profile: Profile;
  id: string;

  subscription: Subscription;

  constructor(private profileService: ProfileService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.activatedRoute.params.subscribe(
      (params: Params) => {
        this.id = params['id'];
        if (!this.id) {
          return;
        }

        this.profileService.getProfile(this.id);
        this.subscription = this.profileService.profileRetrievedEvent.subscribe(
          (retrievedProfile: Profile) => {
            if (!retrievedProfile) {
              this.router.navigate(['/list']);
              return;
            }

            this.profile = retrievedProfile;
            this.changeDetectorRef.detectChanges();
          }
        );
      }
    );
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  onEdit() {
    this.router.navigate(['/profile', this.id]);
  }

  onDelete() {
    this.profileService.deleteProfile(this.profile);
    this.router.navigate(['/list']);
  }
}
