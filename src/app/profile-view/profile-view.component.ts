import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';

import { Profile } from '../profile-model';
import { ProfileService } from '../profile.service';

@Component({
  selector: 'app-profile-view',
  standalone: false,
  templateUrl: './profile-view.component.html',
  styleUrl: './profile-view.component.css',
})
export class ProfileViewComponent implements OnInit {
  profile: Profile;
  id: string;

  constructor(private profileService: ProfileService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit() {
    this.activatedRoute.params.subscribe(
      (params: Params) => {
        this.id = params['id'];
        this.profile = this.profileService.getProfile(this.id);
      }
    );
  }

  onEdit() {
    this.router.navigate(['/profile', this.id]);
  }

  onDelete() {
    this.profileService.deleteProfile(this.profile);
    this.router.navigate(['/list']);
  }
}
