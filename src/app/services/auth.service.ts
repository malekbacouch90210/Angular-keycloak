import { Injectable } from '@angular/core';
import { User } from '../model/user.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  users: User[] = [
    { username: "admin", password: "123", roles: ['ADMIN'] },
    { username: "malek", password: "123", roles: ['USER'] }
  ];
  public loggedUser!: string;
  public isLoggedIn: boolean = false;
  public roles!: string[];

  constructor(private router: Router) {}

  logout(): void {
    this.isLoggedIn = false;
    this.loggedUser = undefined!;
    this.roles = undefined!;
    localStorage.removeItem('loggedUser');
    localStorage.setItem('isLoggedIn', String(this.isLoggedIn));
    this.router.navigate(['login']);
  }

  signIn(user: User): boolean {
    let validUser: boolean = false;
    this.users.forEach((curUser) => {
      if (user.username === curUser.username && user.password === curUser.password) {
        validUser = true;
        this.loggedUser = curUser.username;
        this.isLoggedIn = true;
        this.roles = curUser.roles;
        localStorage.setItem('loggedUser', this.loggedUser);
        localStorage.setItem('isLoggedIn', String(this.isLoggedIn));
      }
    });
    return validUser;
  }

  isAdmin(): boolean {
    if (!this.roles) {
      return false;
    }
    return this.roles.indexOf('ADMIN') > -1;
  }
}