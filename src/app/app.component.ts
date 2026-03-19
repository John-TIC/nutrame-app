import { Component } from '@angular/core';

import { App } from '@capacitor/app'; // Importación necesaria
import { Platform } from '@ionic/angular'; // Para verificar si es Android

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  public appPages = [
    { title: 'Inbox', url: '/folder/inbox', icon: 'mail' },
    // { title: 'Outbox', url: '/folder/outbox', icon: 'paper-plane' },
    // { title: 'Favorites', url: '/folder/favorites', icon: 'heart' },
    // { title: 'Archived', url: '/folder/archived', icon: 'archive' },
    // { title: 'Trash', url: '/folder/trash', icon: 'trash' },
    // { title: 'Spam', url: '/folder/spam', icon: 'warning' },
  ];
  // public labels = ['Family', 'Friends', 'Notes', 'Work', 'Travel', 'Reminders'];
  constructor(private platform: Platform) { }

  async salirApp() {
    // Solo permitir salir si es Android
    if (this.platform.is('android')) {
      await App.exitApp();
    } else {
      console.log('La funcionalidad de salir está diseñada para Android.');
    }
  }
}
