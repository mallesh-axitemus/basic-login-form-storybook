import { Injectable, signal } from '@angular/core';

export interface ToastInfo {
  id: string;
  header: string;
  body: string;
  delay?: number;
}

function nextToastId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

@Injectable({ providedIn: 'root' })
export class AppToastService {
  private _toasts = signal<ToastInfo[]>([]);
  readonly toasts = this._toasts.asReadonly();

  show(header: string, body: string, delay: number = 3000) {
    const toast: ToastInfo = { id: nextToastId(), header, body, delay };
    this._toasts.update((toasts) => [...toasts, toast]);
  }

  remove(toast: ToastInfo) {
    this._toasts.update((toasts) => toasts.filter((t) => t.id !== toast.id));
  }
}
