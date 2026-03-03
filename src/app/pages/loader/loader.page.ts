import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { App } from '@capacitor/app'; // Importación necesaria
import { Platform } from '@ionic/angular'; // Para verificar si es Android

@Component({
  selector: 'app-loader',
  templateUrl: './loader.page.html',
  styleUrls: ['./loader.page.scss'],
  standalone: false,
})
export class LoaderPage implements OnInit {

  isLoading: boolean = true;
  constructor(private router: Router, private platform: Platform) { }

  ngOnInit() {
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
    }, 3000); // Hide after 3 seconds

  }
  gotoCarousel() {
    setTimeout(() => {
      this.router.navigate(['/carousel']);
    }, 300);
    // this.router.navigate(['/carousel']);
  }

    async salirApp() {
    // Solo permitir salir si es Android
    if (this.platform.is('android')) {
      await App.exitApp();
    } else {
      console.log('La funcionalidad de salir está diseñada para Android.');
    }
  }
}
