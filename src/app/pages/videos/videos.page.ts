import { Component, OnInit, inject } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { YouTubePlayer } from '@angular/youtube-player';
import { Observable, of } from 'rxjs';
import { Video } from 'src/app/models/video.model';

/**
 * Página de listado y reproducción en línea de videos de apoyo nutricional.
 */
@Component({
  selector: 'app-videos',
  templateUrl: './videos.page.html',
  standalone: false,
})
export class VideosPage implements OnInit {
  private readonly router = inject(Router);
  private readonly navigationDelayMs = 300;

  private mockVideos: Video[] = [
    {
      id: '1',
      vtitle: 'Dietas Hospitalarias-1',
      thumbnailUrl: '../assets/images/Dietas_B.jpg',
      videoUrl: 'mSC5hXZISvw',
      description: 'Dietas x Consistencia.',
      views: 1000,
      likes: 100,
    },
    {
      id: '2',
      vtitle: 'Dietas Hospitalarias-2',
      thumbnailUrl: '../assets/images/Dietas_2.jpg',
      videoUrl: 'hXzVy2HSfi8',
      description: 'Dietas x Composición.',
      views: 800,
      likes: 80,
    },
    {
      id: '3',
      vtitle: 'Dietoterapia',
      thumbnailUrl: '../assets/images/Dietas_C.jpg',
      videoUrl: 'DooLuqs4HqE',
      description: 'Ejercício Derivación.',
      views: 1500,
      likes: 120,
    },
    {
      id: '4',
      vtitle: 'Refuerzo Pedagógico',
      thumbnailUrl: '../assets/images/Dietas_D.jpg',
      videoUrl: 'CMMmwsyNb7c',
      description: 'Ejercício Derivación.',
      views: 1500,
      likes: 120,
    },
    {
      id: '5',
      vtitle: 'BPM',
      thumbnailUrl: '../assets/images/BPM.jpg',
      videoUrl: 'FJm8-vXLbwQ',
      description: 'Ejercício Limpieza Alimentos.',
      views: 1500,
      likes: 120,
    },
  ];

  videos: Video[] = [];
  selectedVideo: Video | null = null;

  readonly playerVars: YouTubePlayer['playerVars'] = {
    autoplay: 1,
    playsinline: 1,
    rel: 0,
  };

  /**
   * Inicializa el catálogo de videos al cargar la página.
   *
   * @example
   * this.ngOnInit();
   */
  ngOnInit(): void {
    this.getVideos().subscribe((videos) => {
      this.videos = videos;
    });
  }

  /**
   * Selecciona un video para cargarlo en el reproductor superior sticky.
   *
   * @param video Video seleccionado desde la lista.
   * @example
   * this.selectVideo(this.videos[0]);
   */
  selectVideo(video: Video): void {
    this.selectedVideo = video;
  }

  /**
   * Cierra el reproductor superior limpiando la selección actual.
   *
   * @example
   * this.clearSelectedVideo();
   */
  clearSelectedVideo(): void {
    this.selectedVideo = null;
  }

  /**
   * Indica si el video recibido corresponde al que está activo en reproducción.
   *
   * @param video Video a evaluar.
   * @returns `true` cuando coincide con `selectedVideo`.
   * @example
   * const activo = this.isVideoSelected(video);
   */
  isVideoSelected(video: Video): boolean {
    return this.selectedVideo?.id === video.id;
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
   * Abre la vista dedicada de reproducción pasando el identificador y título del video.
   *
   * @param videoId Identificador del video en YouTube.
   * @param videoT Título descriptivo del video.
   * @example
   * this.goToDetailsPage('mSC5hXZISvw', 'Dietas Hospitalarias-1');
   */
  goToDetailsPage(videoId: string, videoT: string): void {
    const navigationExtras: NavigationExtras = {
      queryParams: {
        special: JSON.stringify(videoId),
        specialA: JSON.stringify(videoT),
      },
    };
    this.router.navigate(['/videoplayback'], navigationExtras);
  }

  /**
   * Obtiene el listado observable de videos disponibles.
   *
   * @returns Observable con el arreglo de videos.
   * @example
   * this.getVideos().subscribe((lista) => console.log(lista.length));
   */
  getVideos(): Observable<Video[]> {
    return of(this.mockVideos);
  }

  private navigateWithDelay(route: string): void {
    setTimeout(() => {
      this.router.navigate([route]);
    }, this.navigationDelayMs);
  }
}
