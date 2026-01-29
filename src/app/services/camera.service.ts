import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Injectable({
  providedIn: 'root',
})
export class CameraService {
  async tomarFoto(): Promise<string> {
    try {
      const foto = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera
      });

      return `data:image/jpeg;base64,${foto.base64String}`;
    } catch (error) {
      console.error('error al tomar la foto:', error);
      throw error;
    }
  }

  async seleccionarFoto(): Promise<string> {
    try {
      const foto = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: CameraSource.Photos
      });

      return `data:image/jpeg;base64,${foto.base64String}`;
    } catch (error) {
      console.error('error al seleccionar la foto:', error);
      throw error;
    }
  }
}
