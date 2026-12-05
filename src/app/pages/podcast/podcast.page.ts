import { Component, OnInit, inject } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { YouTubePlayer } from '@angular/youtube-player';
import { Observable, of } from 'rxjs';
import { Pc } from 'src/app/models/podcast.model';

/**
 * Página de listado y reproducción en línea de episodios PodCast nutricionales.
 */
@Component({
  selector: 'app-podcast',
  templateUrl: './podcast.page.html',
  standalone: false,
})
export class PodcastPage implements OnInit {
  private readonly router = inject(Router);
  private readonly navigationDelayMs = 300;

  private mockPcs: Pc[] = [
    {
      id: '1',
      pctitle: 'Dietas Pediátricas',
      thumbnailUrl: '../assets/images/Dietas_pediatricas.jpg',
      pcUrl: 'j6VHqzKqQvs',
      description: 'Audio de apoyo.',
      views: 1000,
      likes: 100,
    },
    {
      id: '2',
      pctitle: 'Dietas x Consistencia',
      thumbnailUrl: '../assets/images/Dietas x Consistencia.jpg',
      pcUrl: 'iAOTBP69Z8Q',
      description: 'Audio de apoyo.',
      views: 800,
      likes: 80,
    },
    {
      id: '3',
      pctitle: 'Dietas x Composición de Nutrientes',
      thumbnailUrl: '../assets/images/Dietas x Composición nutrientes.jpg',
      pcUrl: 'Z53IhpXnRf8',
      description: 'Audio de apoyo.',
      views: 1500,
      likes: 120,
    },
    {
      id: '4',
      pctitle: 'Dietas Hipoalergénicas',
      thumbnailUrl: '../assets/images/Dieta Hipoalergénica.jpg',
      pcUrl: 'o1XNeZfk23M',
      description: 'Audio de apoyo.',
      views: 1500,
      likes: 120,
    },
  ];

  podCasts: Pc[] = [];
  selectedPodcast: Pc | null = null;

  readonly playerVars: YouTubePlayer['playerVars'] = {
    autoplay: 1,
    playsinline: 1,
    rel: 0,
  };

  /**
   * Inicializa el catálogo de episodios PodCast al cargar la página.
   *
   * @example
   * this.ngOnInit();
   */
  ngOnInit(): void {
    this.getPc().subscribe((podCasts) => {
      this.podCasts = podCasts;
    });
  }

  /**
   * Selecciona un episodio para reproducirlo en el reproductor superior sticky.
   *
   * @param podcast Episodio seleccionado desde la lista.
   * @example
   * this.selectPodcast(this.podCasts[0]);
   */
  selectPodcast(podcast: Pc): void {
    this.selectedPodcast = podcast;
  }

  /**
   * Cierra el reproductor superior limpiando el episodio activo.
   *
   * @example
   * this.clearSelectedPodcast();
   */
  clearSelectedPodcast(): void {
    this.selectedPodcast = null;
  }

  /**
   * Indica si el episodio recibido está actualmente seleccionado para reproducción.
   *
   * @param podcast Episodio a evaluar.
   * @returns `true` cuando coincide con `selectedPodcast`.
   * @example
   * const activo = this.isPodcastSelected(podcast);
   */
  isPodcastSelected(podcast: Pc): boolean {
    return this.selectedPodcast?.id === podcast.id;
  }

  /**
   * Navega de regreso a la vista del carrusel principal.
   *
   * @example
   * this.returnCarousel();
   */
  returnCarousel(): void {
    this.navigateWithDelay('/carousel');
  }

  /**
   * Navega de regreso a la pantalla inicial de la aplicación.
   *
   * @example
   * this.returnInicio();
   */
  returnInicio(): void {
    this.navigateWithDelay('/loader');
  }

  /**
   * Abre la vista dedicada de reproducción pasando el identificador y título del episodio.
   *
   * @param pcId Identificador del episodio en YouTube.
   * @param pcT Título del episodio.
   * @example
   * this.goToDetailsPage('j6VHqzKqQvs', 'Dietas Pediátricas');
   */
  goToDetailsPage(pcId: string, pcT: string): void {
    const navigationExtras: NavigationExtras = {
      queryParams: {
        special: JSON.stringify(pcId),
        specialA: JSON.stringify(pcT),
      },
    };
    this.router.navigate(['/pcplayback'], navigationExtras);
  }

  /**
   * Obtiene el listado observable de episodios PodCast disponibles.
   *
   * @returns Observable con el arreglo de episodios.
   * @example
   * this.getPc().subscribe((lista) => console.log(lista.length));
   */
  getPc(): Observable<Pc[]> {
    return of(this.mockPcs);
  }

  private navigateWithDelay(route: string): void {
    setTimeout(() => {
      this.router.navigate([route]);
    }, this.navigationDelayMs);
  }
}
