import { Component, OnInit } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';

import { Observable, of } from 'rxjs';
import { Pc } from 'src/app/models/podcast.model';

@Component({
  selector: 'app-podcast',
  templateUrl: './podcast.page.html',
  styleUrls: ['./podcast.page.scss'],
  standalone: false,
})
export class PodcastPage implements OnInit {
    private mockPcs: Pc[] = [
      {
        id: '1', pctitle: 'Dietas Pediátricas', thumbnailUrl: '../assets/images/Dietas_pediatricas.jpg', pcUrl: 'j6VHqzKqQvs', description: 'Audio de apoyo.', views: 1000, likes: 100
      },
      {
        id: '2', pctitle: 'Dietas x Consistencia', thumbnailUrl: '../assets/images/Dietas x Consistencia.jpg', pcUrl: 'iAOTBP69Z8Q', description: 'Audio de apoyo.', views: 800, likes: 80
      },
      {
        id: '3', pctitle: 'Dietas x Composición de Nutrientes', thumbnailUrl: '../assets/images/Dietas x Composición nutrientes.jpg', pcUrl: 'Z53IhpXnRf8', description: 'Audio de apoyo.', views: 1500, likes: 120
      },
      {
        id: '4', pctitle: 'Dietas Hipoalergénicas', thumbnailUrl: '../assets/images/Dieta Hipoalergénica.jpg', pcUrl: 'o1XNeZfk23M', description: 'Audio de apoyo.', views: 1500, likes: 120
      },
    ];

    podCasts: Pc[] = [];


  constructor(private router: Router,) { }

  ngOnInit() {
    this.getPc().subscribe(podCasts => {
    this.podCasts = podCasts;
    });
  }

  returnCarousel() {
    setTimeout(() => {
      this.router.navigate(['/carousel']);
    }, 300);
  }

  returnInicio() {
    setTimeout(() => {
      this.router.navigate(['/loader']);
    }, 300);
  }

  gotoVideoPB() {
    this.router.navigate(['/videoplayback']);
  }

  goToDetailsPage(pcId: string, pcT: string) {
    let navigationExtras: NavigationExtras = {
      queryParams: {
        special: JSON.stringify(pcId),
        specialA: JSON.stringify(pcT)
      }
    };
    this.router.navigate(['/pcplayback'], navigationExtras);
  }

  getPc(): Observable<Pc[]> {
      return of(this.mockPcs);
    }

}
