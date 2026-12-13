import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.isaialvarado.vinlandvoyage',
  appName: 'Vinland Voyage',
  webDir: 'www',
  backgroundColor: '#06222e',
  android: {
    allowMixedContent: false
  }
};

export default config;
