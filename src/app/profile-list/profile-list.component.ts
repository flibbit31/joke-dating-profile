import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { Subscription } from 'rxjs';

import { Profile } from '../profile-model';
import { ProfileService} from '../profile.service';

@Component({
  selector: 'app-profile-list',
  standalone: false,
  templateUrl: './profile-list.component.html',
  styleUrl: './profile-list.component.css',
  changeDetection: ChangeDetectionStrategy.Eager
})
export class ProfileListComponent implements OnInit, OnDestroy {
  profiles: Profile[] = [];

  subscription: Subscription;

  constructor(private profileService: ProfileService, 
    private changeDetectorRef: ChangeDetectorRef) {}

  ngOnInit() {
    //console.log('Loading list');
    this.profileService.getProfiles();

    this.subscription = this.profileService.profileListChangedEvent.subscribe(
      (profilesList: Profile[]) => {
        this.profiles = profilesList;
        console.log(this.profiles);
        this.changeDetectorRef.detectChanges();
      }
    );
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
