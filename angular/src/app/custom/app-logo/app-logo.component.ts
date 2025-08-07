import { Component } from '@angular/core';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-logo',
  template: `
<a class="navbar-brand" routerLink="/">
<span class="logo-text">{{ appName }}</span>
</a>
  `,
  styles: [`
    .navbar-brand {
      display: flex;
      align-items: center;
      text-decoration: none;
      color: inherit;
    }
    .logo-text {
      font-size: 25px;
      font-weight: 600;
      color: white;
    }
    .navbar-brand:hover {
      text-decoration: none;
      color: inherit;
    }
  `]
})
export class AppLogoComponent {
  appName = environment.application.name;
}
