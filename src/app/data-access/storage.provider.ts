import { InjectionToken } from '@angular/core';
import { StorageAdapter } from './storage.interface';
import { LocalStorageAdapter } from './local-storage.adapter';

export const STORAGE_ADAPTER = new InjectionToken<StorageAdapter>('StorageAdapter');

export function provideStorage() {
  return {
    provide: STORAGE_ADAPTER,
    useFactory: () => new LocalStorageAdapter(),
  };
}
