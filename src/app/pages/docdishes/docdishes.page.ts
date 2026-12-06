import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';

/** Identificadores de los tres bloques temáticos de la guía nutricional. */
export type BloqueContenido = 'base' | 'grupos' | 'adicionales';

/** Descriptor de cada opción en el selector principal de bloques. */
export interface BloqueOpcion {
  id: BloqueContenido;
  titulo: string;
}

/** Elemento informativo perteneciente a un bloque de contenido. */
export interface ItemContenido {
  id: string;
  etiqueta: string;
  titulo: string;
  parrafos: readonly string[];
}

/**
 * Página informativa de guías alimentarias basada en el plato saludable,
 * organizada por bloques temáticos con divulgación progresiva Mobile-First.
 */
@Component({
  selector: 'app-docdishes',
  templateUrl: './docdishes.page.html',
  standalone: false,
})
export class DocdishesPage implements OnInit {
  private readonly router = inject(Router);
  private readonly navigationDelayMs = 300;

  bloqueActivo: BloqueContenido = 'base';

  readonly bloques: readonly BloqueOpcion[] = [
    { id: 'base', titulo: 'Información base del contenido' },
    { id: 'grupos', titulo: 'Grupos de Alimentos' },
    { id: 'adicionales', titulo: 'Elementos Adicionales' },
  ];

  readonly contenidoBase: readonly ItemContenido[] = [
    {
      id: 'contexto',
      etiqueta: 'Contexto',
      titulo: 'Sensibilización / Guía',
      parrafos: [
        'En ésta app usted podrá reforzar los conocimientos aprendidos. Utilícelo para recordar la importancia de una buena alimentación en cuanto a cantidad y calidad se refiere.  ¡Aproveche esta ayuda digital!!!',
        'Esta guía correspondiente al plato saludable le permitirá acceder a elegir una alimentación saludable, teniendo en cuenta lo que se requiere en cuanto a macro y micronutrientes se refiere para estar saludable.',
      ],
    },
  ];

  readonly gruposAlimentos: readonly ItemContenido[] = [
    {
      id: 'grupo1',
      etiqueta: 'GRUPO - 1',
      titulo: 'Cereales, tubérculos, raíces, plátanos y derivados',
      parrafos: [
        'Estos alimentos proveen la mayor cantidad de energía que utiliza el organismo para realizar todas sus funciones, tales como respirar, moverse, crecer y reparar tejidos. Además, los cereales integrales aportan fibra que ayuda al buen funcionamiento del sistema digestivo. Son una fuente importante de carbohidratos complejos o de lenta digestión.',
      ],
    },
    {
      id: 'grupo2',
      etiqueta: 'GRUPO - 2',
      titulo: 'Frutas / Verduras',
      parrafos: [
        'Son fuente disponible y muy variada de micronutrientes (vitaminas y minerales), las cuales contribuyen a la regulación de diferentes procesos vitales como evitar el estreñimiento; gracias a su contenido de fibra dietaría, ayudan a reducir los niveles de colesterol y disminuir la absorción de la glucosa, lo que previene enfermedades crónicas. Contienen fitonutrientes que tienen una función antioxidante, es decir, rompen los radicales libres que son las sustancias que generan daño en los órganos y están relacionadas con el proceso de envejecimiento y el cáncer.',
      ],
    },
    {
      id: 'grupo3',
      etiqueta: 'GRUPO - 3',
      titulo: 'Leche y productos lácteos',
      parrafos: [
        'Fuente importante de proteínas y calcio, su consumo favorece el crecimiento de huesos, dientes sanos y fuertes en niños. En personas adultas previene la aparición de enfermedades como la osteoporosis, la cual consiste en un debilitamiento de los huesos que nos expone a mayores riesgos de fracturas.',
      ],
    },
    {
      id: 'grupo4',
      etiqueta: 'GRUPO - 4',
      titulo: 'Carnes, huevos, leguminosas/frutos secos y semillas',
      parrafos: [
        'Fuente de proteína de alta calidad (alto valor biológico), favorece la salud de músculos, dientes y huesos. En niños contribuye al crecimiento, en personas adultas sanas ayuda a mantener el funcionamiento del cuerpo. Las leguminosas son granos secos que crecen en vaina como el frijol, las lentejas, las habas, ricos en fibra que contienen carbohidratos, proteínas, minerales como hierro calcio y zinc, vitamina A y vitaminas del complejo B.',
      ],
    },
    {
      id: 'grupo5',
      etiqueta: 'GRUPO - 5',
      titulo: 'Grasas',
      parrafos: [
        'El consumo de las grasas insaturadas favorece la salud de corazón, venas y arterias, mientras que el consumo alto de las grasas saturadas puede desarrollar hipertensión, infartos y otras alteraciones de la salud.',
        'Las grasas insaturadas o polinsaturadas cumplen importantes funciones en nuestro cuerpo tales como permitir que se conserve la temperatura corporal, proteger los órganos internos de golpes y lesiones, permitir la absorción de las vitaminas A, D, E y K, proporcionar saciedad, además de absorber y retener sabores de los alimentos.',
      ],
    },
    {
      id: 'grupo6',
      etiqueta: 'GRUPO - 6',
      titulo: 'Azúcares',
      parrafos: [
        'Los carbohidratos simples son descompuestos rápidamente por el cuerpo para ser usados como energía y se encuentran en forma natural en alimentos como las frutas, la leche y sus derivados. También se encuentran disponibles en azúcares procesados y refinados como los dulces, el azúcar común, los almíbares y las gaseosas los cuales son dañinos para la salud.',
      ],
    },
  ];

  readonly elementosAdicionales: readonly ItemContenido[] = [
    {
      id: 'grupo7',
      etiqueta: 'Agua',
      titulo: 'Agua',
      parrafos: [
        'Permite el trasporte de nutrientes a las células. Colabora en el proceso digestivo, en la respiración y en la circulación sanguínea. Interviene en la contracción de los músculos y da flexibilidad y elasticidad a los tejidos. Participa en el buen funcionamiento del cerebro y de los nervios.',
        'Cuando el cuerpo humano no tiene la cantidad de líquido necesaria, las células desaceleran sus actividades y generan menos energía. Los calambres se presentan por el desequilibrio entre las proporciones de electrolitos y minerales, generando que los músculos no funcionen correctamente. Adicionalmente una inadecuada hidratación genera en el organismo descensos de rendimiento, dificultades de concentración, dolores de cabeza, irritabilidad y somnolencia, y aumentos de la temperatura corporal y de la tasa respiratoria.',
      ],
    },
    {
      id: 'grupo8',
      etiqueta: 'Ejercício',
      titulo: 'Ejercício',
      parrafos: [
        'No olvidemos que la actividad física y la nutrición trabajan de manera conjunta para mejorar la salud y con ello la calidad de vida, además que por sí solo, es un factor determinante para el mantenimiento de un adecuado estado de salud.',
      ],
    },
  ];

  /**
   * Inicializa la vista con el bloque base activo por defecto.
   *
   * @example
   * this.ngOnInit();
   */
  ngOnInit(): void {
    this.bloqueActivo = 'base';
  }

  /**
   * Cambia el bloque temático activo en la vista de profundización.
   *
   * @param bloque Identificador del bloque seleccionado.
   * @example
   * this.seleccionarBloque('grupos');
   */
  seleccionarBloque(bloque: BloqueContenido): void {
    this.bloqueActivo = bloque;
  }

  /**
   * Procesa el cambio emitido por `ion-segment` validando el identificador recibido.
   *
   * @param event Evento emitido al seleccionar un segmento.
   * @example
   * this.onSegmentChange(event);
   */
  onSegmentChange(event: CustomEvent<{ value?: string | number }>): void {
    const valor = event.detail?.value;
    if (valor === 'base' || valor === 'grupos' || valor === 'adicionales') {
      this.seleccionarBloque(valor);
    }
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

  private navigateWithDelay(route: string): void {
    setTimeout(() => {
      this.router.navigate([route]);
    }, this.navigationDelayMs);
  }
}
