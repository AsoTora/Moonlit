import { mobile } from '@e2e-dev/mobile';
import type { E2EConfig } from 'e2e';

const config = {
  assertionTimeout: 20_000,
  targets: [
    {
      app: {
        bundleId: 'com.moonlit',
        ...(process.env.E2E_IOS_APP_PATH
          ? {
              appPath: process.env.E2E_IOS_APP_PATH,
            }
          : {}),
      },
      engine: mobile({
        device: process.env.E2E_DEVICE,
        platform: 'ios',
      }),
      name: 'ios',
    },
    {
      app: {
        bundleId: 'com.moonlit.dreamVoice',
        ...(process.env.E2E_ANDROID_APP_PATH
          ? {
              appPath: process.env.E2E_ANDROID_APP_PATH,
            }
          : {}),
      },
      engine: mobile({
        device: process.env.E2E_DEVICE,
        platform: 'android',
      }),
      name: 'android',
    },
  ],
  workers: 1,
} satisfies E2EConfig;

export default config;
