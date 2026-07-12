import { Component, Input } from '@angular/core';
import { Profile } from '../profile-model';

@Component({
  selector: 'app-profile-item',
  standalone: false,
  templateUrl: './profile-item.component.html',
  styleUrl: './profile-item.component.css',
})
export class ProfileItemComponent {
  @Input() profile: Profile;
}
