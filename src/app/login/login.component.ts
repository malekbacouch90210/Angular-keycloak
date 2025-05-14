import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../model/user.model';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styles: ['']
})
export class LoginComponent {
  user = new User();
  erreur = 0;

  constructor(private authService: AuthService, private router: Router) {}

  onLoggedin(): void {
    console.log(this.user);
    const isValidUser: boolean = this.authService.signIn(this.user);
    if (isValidUser) {
      this.router.navigate(['/mangas']);
    } else {
      this.erreur = 1;
    }
  }
}
