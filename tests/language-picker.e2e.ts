import { expect, test } from 'e2e';
import type { Locator, Screen } from 'e2e';

const backdropTap = {
  x: 40,
  y: 120,
};

const setFallback = async (control: Locator, platform: string, enabled: boolean) => {
  // XCTest reports UISwitch state as a numeric value, without a checked attribute.
  if (platform === 'ios') {
    const value = enabled ? '1' : '0';
    if ((await control.inputValue()) !== value) {
      await control.tap();
    }
    await expect(control).toHaveValue(value);
  } else if (enabled) {
    await control.check();
    await expect(control).toBeChecked();
  } else {
    await control.uncheck();
    await expect(control).not.toBeChecked();
  }
};

const ensureOnHome = async (screen: Screen) => {
  const pill = screen.getByTestId('language-pill-button');
  const continueButton = screen.getByTestId('onboarding-continue-button');

  const skip = screen.getByTestId('paywall-top-skip');
  await pill.or(continueButton).or(skip).waitFor({ timeout: 20_000 });

  for (let step = 0; step < 4; step += 1) {
    if (!(await continueButton.isVisible())) {
      break;
    }

    await continueButton.tap();
  }

  await pill.or(skip).waitFor({ timeout: 20_000 });
  if (await skip.isVisible()) {
    await skip.tap();
  }
  await expect(pill).toBeVisible();
};

const openLanguagePickerFromHome = async (screen: Screen) => {
  await screen.getByTestId('language-pill-button').tap();
  await expect(screen.getByTestId('language-picker-modal')).toBeVisible();
};

const closeLanguagePicker = async (screen: Screen) => {
  await screen.getByTestId('language-picker-backdrop').tap({
    position: backdropTap,
  });
  await expect(screen.getByTestId('language-picker-modal')).toBeHidden();
};

test.beforeEach(async ({ app, screen }) => {
  await app.open();
  await ensureOnHome(screen);
});

test('selects Spanish from the Home language pill', async ({ app, platform, screen }) => {
  await app.screenshot('home-initial');

  await openLanguagePickerFromHome(screen);
  await screen.getByTestId('language-option-es-MX').tap();
  await expect(screen.getByTestId('language-picker-fallback-switch')).toBeVisible();
  await setFallback(screen.getByTestId('language-picker-fallback-switch'), platform, true);
  await app.screenshot('language-picker-es-mx');

  await closeLanguagePicker(screen);
  await expect(screen.getByTestId('language-pill-button')).toHaveText('ES');
  await expect(screen.getByTestId('tab-home')).toHaveText('Inicio');
  await app.screenshot('home-es-fallback');
});

test('toggles the English fallback and shows it in Settings', async ({ app, platform, screen }) => {
  await openLanguagePickerFromHome(screen);
  await screen.getByTestId('language-option-es-MX').tap();

  const fallbackSwitch = screen.getByTestId('language-picker-fallback-switch');
  await expect(fallbackSwitch).toBeVisible();
  await setFallback(fallbackSwitch, platform, true);
  await setFallback(fallbackSwitch, platform, false);
  await setFallback(fallbackSwitch, platform, true);

  await closeLanguagePicker(screen);
  await expect(screen.getByTestId('tab-settings')).toHaveText('Ajustes');
  await screen.getByTestId('tab-settings').tap();
  await expect(screen.getByTestId('settings-story-language-row')).toBeVisible();
  const settingsSwitch = screen.getByTestId('settings-include-english-switch');
  if (platform === 'ios') {
    await expect(settingsSwitch).toHaveValue('1');
  } else {
    await expect(settingsSwitch).toBeChecked();
  }
  await app.screenshot('settings-es');
});

test('returns to English from Settings', async ({ app, screen }) => {
  await openLanguagePickerFromHome(screen);
  await screen.getByTestId('language-option-es-MX').tap();
  await closeLanguagePicker(screen);

  await expect(screen.getByTestId('tab-settings')).toHaveText('Ajustes');
  await screen.getByTestId('tab-settings').tap();
  await expect(screen.getByTestId('settings-include-english-switch')).toBeVisible();
  await screen.getByTestId('settings-story-language-row').tap();
  await expect(screen.getByTestId('language-picker-modal')).toBeVisible();
  await screen.getByTestId('language-option-en').tap();
  await closeLanguagePicker(screen);

  await expect(screen.getByTestId('settings-include-english-switch')).toBeHidden();
  await screen.getByTestId('tab-home').tap();
  await expect(screen.getByTestId('language-pill-button')).toHaveText('EN');
  await app.screenshot('home-en-restored');
});
