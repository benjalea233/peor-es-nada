import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.peoresnada.app',
  appName: 'Peor es Nada',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    Camera: {
      android: {
        allowEdit: false,
        saveToGallery: true,
        correctOrientation: true
      },
      ios: {
        allowEdit: false,
        saveToGallery: true,
        correctOrientation: true
      }
    }
  }
};

export default config;