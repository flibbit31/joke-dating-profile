import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';

import { Profile } from '../profile-model';
import { ProfileService} from '../profile.service';

@Component({
  selector: 'app-profile-list',
  standalone: false,
  templateUrl: './profile-list.component.html',
  styleUrl: './profile-list.component.css',
})
export class ProfileListComponent implements OnInit, OnDestroy {
  profiles: Profile[] = [];

  subscription: Subscription;

  constructor(private profileService: ProfileService) {}

  ngOnInit() {
    console.log('Loading list');
    this.profileService.getProfiles();

    this.subscription = this.profileService.profileListChangedEvent.subscribe(
      (profilesList: Profile[]) => {
        this.profiles = profilesList;
        console.log(this.profiles);
      }
    );
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
