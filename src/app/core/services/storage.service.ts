import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';

/**
 * @description
 * Service to handle key-value data storage across multiple platforms.
 * It automatically detects the current platform and routes the data to either
 * browser `localStorage` (for web) or Capacitor `Preferences` (for iOS and Android).
 */
@Injectable({
  providedIn: 'root'
})
export class StorageService {

  /**
   * Holds the current platform string ('web', 'ios', or 'android').
   */
  private platform: string = Capacitor.getPlatform();

  /**
   * Saves a string item associated with a specific key.
   *
   * @param name The unique key/identifier for the data.
   * @param item The string value to be stored.
   * @throws {Error} If the current platform is not supported.
   */
  public async save(name: string, item: string): Promise<void> {

    if (this.platform === "web")
      localStorage.setItem(name, item);

    else if (this.platform === "ios" || this.platform === "android")
      await Preferences.set({ key: name, value: item });

    else
      throw new Error(`Unsupported platform.`);

  }

  /**
   * Retrieves a stored item by its key name.
   *
   * @param name The unique key/identifier of the item to retrieve.
   * @returns A promise that resolves to the stored string value.
   * @throws {Error} If the key does not exist in storage.
   */
  public async get(name: string): Promise<string> {

    if (this.platform === "web") {
      const item = localStorage.getItem(name);
      if (item) return item;
    }
    else if (this.platform === "ios" || this.platform === "android") {
      const { value } = await Preferences.get({ key: name });
      if (value) return value;
    }

    // Triggered if the item is null/undefined in any platform
    throw new Error(`The element with the key "${name}" was not found.`);
  }

  /**
   * Removes a specific item from storage by its key name.
   *
   * @param name The unique key/identifier of the item to remove.
   */
  public async remove(name: string): Promise<void> {

    if (this.platform === "web")
      localStorage.removeItem(name);

    else if (this.platform === "ios" || this.platform === "android")
      await Preferences.remove({ key: name });

  }

  /**
   * Clears all stored key-value pairs from the storage.
   */
  public async removeAll(): Promise<void> {

    if (this.platform === "web")
      localStorage.clear();

    else if (this.platform === "ios" || this.platform === "android")
      await Preferences.clear();

  }
}
