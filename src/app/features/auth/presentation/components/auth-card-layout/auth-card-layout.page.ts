import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-auth-card-layout',
  templateUrl: './auth-card-layout.page.html',
  styleUrls: ['./auth-card-layout.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterOutlet]
})
export class AuthCardLayoutPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
