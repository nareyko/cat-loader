/**
 * Cat Loader Angular Component
 *
 * @module @cat-loader/angular
 */

import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnDestroy,
  ElementRef,
  NgZone,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { CatLoader } from '../cat-loader-factory.js';
import '../tokens.css';

/**
 * CatLoader Angular Component
 */
@Component({
  selector: 'cat-loader',
  standalone: true,
  template: '<div></div>',
  styles: [],
})
export class CatLoaderComponent implements OnInit, OnDestroy, OnChanges {
  @Input() size: number = 120;
  @Input() theme: 'auto' | 'light' | 'dark' = 'auto';
  @Input() animationSpeed: number = 1.0;
  @Input() label: string = '';
  @Input() ariaLabel: string = 'Loading';
  @Input() timeout: number | null = null;
  @Input() enablePerformanceObserver: boolean = false;
  @Input() onEvent?: (eventName: string, payload: any) => void;

  @Output() start = new EventEmitter<void>();
  @Output() stop = new EventEmitter<void>();
  @Output() themeChanged = new EventEmitter<{ theme: string }>();
  @Output() error = new EventEmitter<{ error: Error }>();
  @Output() timeoutEvent = new EventEmitter<{
    instanceId: string;
    timestamp: number;
    duration: number;
    timeout: number;
  }>();
  @Output() performanceMeasure = new EventEmitter<{
    instanceId: string;
    timestamp: number;
    duration: number;
    startTime: number;
  }>();

  private loaderInstance: any = null;
  private eventListeners: Array<{ element: HTMLElement; event: string; handler: EventListener }> = [];

  constructor(
    private elementRef: ElementRef<HTMLElement>,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.createLoader();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.loaderInstance) {
      if (changes['label'] && !changes['label'].firstChange) {
        this.loaderInstance.setLabel(this.label);
      }
      if (changes['theme'] && !changes['theme'].firstChange) {
        this.loaderInstance.setTheme(this.theme);
      }
      // If size, animationSpeed, ariaLabel, timeout, or enablePerformanceObserver changed, recreate loader
      if (
        changes['size'] ||
        changes['animationSpeed'] ||
        changes['ariaLabel'] ||
        changes['timeout'] ||
        changes['enablePerformanceObserver'] ||
        changes['onEvent']
      ) {
        this.destroyLoader();
        this.createLoader();
      }
    }
  }

  ngOnDestroy(): void {
    this.destroyLoader();
  }

  private createLoader(): void {
    const container = this.elementRef.nativeElement.querySelector('div');
    if (!container) {
      return;
    }

    // Destroy existing instance
    this.destroyLoader();

    // Create loader instance outside Angular zone for better performance
    this.ngZone.runOutsideAngular(() => {
      this.loaderInstance = CatLoader(container, {
        size: this.size,
        theme: this.theme,
        animationSpeed: this.animationSpeed,
        label: this.label,
        ariaLabel: this.ariaLabel,
        timeout: this.timeout,
        enablePerformanceObserver: this.enablePerformanceObserver,
        onEvent: this.onEvent,
      });

      // Set up event listeners
      const handleStart = () => {
        this.ngZone.run(() => this.start.emit());
      };
      const handleStop = () => {
        this.ngZone.run(() => this.stop.emit());
      };
      const handleThemeChanged = (e: CustomEvent) => {
        this.ngZone.run(() => this.themeChanged.emit(e.detail));
      };
      const handleError = (e: CustomEvent) => {
        this.ngZone.run(() => this.error.emit(e.detail));
      };
      const handleTimeout = (e: CustomEvent) => {
        this.ngZone.run(() => this.timeoutEvent.emit(e.detail));
      };
      const handlePerformanceMeasure = (e: CustomEvent) => {
        this.ngZone.run(() => this.performanceMeasure.emit(e.detail));
      };

      container.addEventListener('cat-loader-start', handleStart);
      container.addEventListener('cat-loader-stop', handleStop);
      container.addEventListener('cat-loader-theme-changed', handleThemeChanged as EventListener);
      container.addEventListener('cat-loader-error', handleError as EventListener);
      container.addEventListener('cat-loader-timeout', handleTimeout as EventListener);
      container.addEventListener('cat-loader-performance-measure', handlePerformanceMeasure as EventListener);

      this.eventListeners = [
        { element: container, event: 'cat-loader-start', handler: handleStart },
        { element: container, event: 'cat-loader-stop', handler: handleStop },
        { element: container, event: 'cat-loader-theme-changed', handler: handleThemeChanged as EventListener },
        { element: container, event: 'cat-loader-error', handler: handleError as EventListener },
        { element: container, event: 'cat-loader-timeout', handler: handleTimeout as EventListener },
        {
          element: container,
          event: 'cat-loader-performance-measure',
          handler: handlePerformanceMeasure as EventListener,
        },
      ];

      // Start the loader
      this.loaderInstance.start();
    });
  }

  private destroyLoader(): void {
    // Remove event listeners
    this.eventListeners.forEach(({ element, event, handler }) => {
      element.removeEventListener(event, handler);
    });
    this.eventListeners = [];

    // Destroy loader instance
    if (this.loaderInstance) {
      this.loaderInstance.destroy();
      this.loaderInstance = null;
    }
  }

  // Public methods for programmatic control
  public startLoader(): void {
    this.loaderInstance?.start();
  }

  public stopLoader(): void {
    this.loaderInstance?.stop();
  }

  public setLoaderLabel(text: string): void {
    this.loaderInstance?.setLabel(text);
  }

  public setLoaderTheme(theme: 'auto' | 'light' | 'dark'): void {
    this.loaderInstance?.setTheme(theme);
  }

  public getLoaderInstance(): any {
    return this.loaderInstance;
  }
}
