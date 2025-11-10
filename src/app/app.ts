import { Component } from '@angular/core';
import { Router, RouterOutlet, RouterLink } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'affigen-test';

    constructor(private router: Router) {}

goToCreateVendor() {
    this.router.navigate(['/vendor/create']);
  }

}
