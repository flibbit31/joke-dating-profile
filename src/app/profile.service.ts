import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Subject } from 'rxjs';

import { Profile } from './profile-model';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  profiles: Profile[] = [];

  profileListChangedEvent = new Subject<Profile[]>();
  profileRetrievedEvent = new Subject<Profile>();

  constructor(private httpClient: HttpClient) {}

  getNewId(): string {
    let maxId = 0;

    if (this.profiles.length > 0) {
        for (const profile of this.profiles) {
        const currentId = parseInt(profile.id);
        if (currentId > maxId) {
          maxId = currentId;
        }
      }
    }
    
    maxId++;
    return maxId.toString();
  }

  /*getProfile(id: string) {
    for (const profile of this.profiles) {
      if (profile.id === id) {
        return profile;
      }
    }

    return null;
  }*/

  getProfile(id: string) {
    this.httpClient.get<{ message: String, profile: Profile }>('http://localhost:3000/profiles/' + id)
      .subscribe((responseData) => {
        this.profileRetrievedEvent.next(JSON.parse(JSON.stringify(responseData.profile)));
    });
  }

  getProfiles() {
    this.httpClient.get<{ message: String, profiles: Profile[] }>('http://localhost:3000/profiles/')
      .subscribe((responseData) => {
        this.profiles = responseData.profiles;
        this.profileListChangedEvent.next(this.profiles.slice());
    });
  }

  addProfile(profile: Profile) {
    if (!profile) {
      return;
    }

    profile.id = this.getNewId();

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    this.httpClient.post<{ message: String, profile: Profile}>(
      'http://localhost:3000/profiles/',
      profile,
      { headers: headers }
    ).subscribe((responseData) => {
      this.profiles.push(responseData.profile);
      //console.log(this.profiles);
      this.profileListChangedEvent.next(this.profiles.slice());
    });
  }

  updateProfile(originalProfile: Profile, newProfile: Profile) {
    if (!originalProfile || !newProfile) {
      return;
    }

    const pos = this.profiles.findIndex((element) => element.id === originalProfile.id);
    if(pos < 0) {
      return;
    }

    newProfile.id = originalProfile.id;

    const headers = new HttpHeaders({ 
      'Content-Type': 'application/json'
    });

    this.httpClient.put<{ message: String, profile: Profile }>('http://localhost:3000/profiles/' + originalProfile.id,
      newProfile,
      { headers: headers }
    ).subscribe((responseData) => {
      this.profiles[pos] = newProfile;
      this.profileListChangedEvent.next(this.profiles.slice());
    });
  }

  deleteProfile(profile: Profile) {
    if (!profile) {
      console.log('return 1');
      return;
    }

    const pos = this.profiles.findIndex((element) => element.id === profile.id);
    if (pos < 0) {
      return;
    }

    this.httpClient.delete<{ message: String, profile: Profile }>('http://localhost:3000/profiles/' + profile.id)
    .subscribe((responseData) => {
      this.profiles.splice(pos, 1);
      this.profileListChangedEvent.next(this.profiles.slice());
    });
  }
}
