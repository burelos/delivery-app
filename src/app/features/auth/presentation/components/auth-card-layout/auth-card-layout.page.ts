import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-auth-card-layout',
  templateUrl: './auth-card-layout.page.html',
  styleUrls: ['./auth-card-layout.page.scss'],
  standalone: true,
  imports: [CommonModule, RouterOutlet]
})
export class AuthCardLayoutPage {

  constructor() { }

}
