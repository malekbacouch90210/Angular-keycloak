import { Injectable } from '@angular/core';
import { User } from '../model/user.model';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  apiURL: string = 'http://localhost:8083/users'; 
  token !:string;


  
  public loggedUser!: string;
  public isloggedIn: boolean = false;
  public roles!: string[];
  private helper = new JwtHelperService();
  public regitredUser : User = new User();

  constructor(private router: Router , private http : HttpClient) {}

  login(user : User) { 
    return this.http.post<User>(this.apiURL+'/login', user , {observe:'response'}); 
  } 

  saveToken(jwt:string){ 
    localStorage.setItem('jwt',jwt); 
    this.token = jwt; 
    this.isloggedIn = true; 
    this.decodeJWT();
  }

  decodeJWT() { 
    if (this.token == undefined) return; 
    const decodedToken = this.helper.decodeToken(this.token); 
    this.roles = decodedToken.roles; 
    this.loggedUser = decodedToken.sub; 
  }

  loadToken() { 
    this.token = localStorage.getItem('jwt')!; 
    this.decodeJWT(); 
  }

  logout(): void {
    this.loggedUser = undefined!; 
    this.roles = undefined!; 
    this.token= undefined!; 
    this.isloggedIn = false; 
    localStorage.removeItem('jwt'); 
    this.router.navigate(['/login']);
  }
  getToken():string { 
    return this.token; 
  }

  isTokenExpired(): Boolean { 
    return this.helper.isTokenExpired(this.token); 
  }

  registerUser(user :User){ 
    return this.http.post<User>(
      this.apiURL+'/register', user, {observe:'response'}
    ); 
  }

  setRegistredUser(user : User){ 
    this.regitredUser=user; 
  }
  
  getRegistredUser(){ 
    return this.regitredUser; 
  }

  validateEmail(code : string){ 
    return this.http.get<User>(this.apiURL+'/verifyEmail/'+code); 
  }
  

  /*signIn(user: User): boolean {
    let validUser: boolean = false;
    this.users.forEach((curUser) => {
      if (user.username === curUser.username && user.password === curUser.password) {
        validUser = true;
        this.loggedUser = curUser.username;
        this.isloggedIn = true;
        this.roles = curUser.roles;
        localStorage.setItem('loggedUser', this.loggedUser);
        localStorage.setItem('isLoggedIn', String(this.isloggedIn));
      }
    });
    return validUser;
  }*/

  isAdmin(): boolean {
    if (!this.roles) {
      return false;
    }
    return this.roles.indexOf('ADMIN') >= 0;
  }
}