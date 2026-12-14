import { expect, test } from 'e2e';
import type { Screen } from 'e2e';

const backdropTap = {
  x: 8,
  y: 8,
};

const openLanguagePickerFromHome = async (screen: Screen) => {
  await screen.getByTestId('language-pill-button').tap();
  await expect(screen.getByTestId('language-picker-modal')).toBeVisible();
};

const closeLanguagePicker = async (screen: Screen) => {
  await screen.getByTestId('language-picker-backdrop').tap({
    position: backdropTap,
  });
};

test.beforeEach(async ({ app }) => {
  await app.open();
});

test('selects Spanish from the Home language pill', async ({ screen }) => {
  await openLanguagePickerFromHome(screen);
  await screen.getByTestId('language-option-es-MX').tap();
  await expect(screen.getByTestId('language-picker-fallback-switch')).toBeVisible();
  await closeLanguagePicker(screen);
  await expect(screen.getByTestId('language-pill-button')).toHaveText('ES');
});

test('toggles the English fallback and shows it in Settings', async ({ screen }) => {
  await openLanguagePickerFromHome(screen);
  await screen.getByTestId('language-option-es-MX').tap();

  const fallbackSwitch = screen.getByTestId('language-picker-fallback-switch');
  await expect(fallbackSwitch).toBeVisible();
  await fallbackSwitch.uncheck();
  await expect(fallbackSwitch).not.toBeChecked();
  await fallbackSwitch.check();
  await expect(fallbackSwitch).toBeChecked();

  await closeLanguagePicker(screen);
  await screen.getByTestId('tab-settings').tap();
  await expect(screen.getByTestId('settings-story-language-row')).toBeVisible();
  await expect(screen.getByTestId('settings-include-english-switch')).toBeVisible();
});

test('returns to English from Settings', async ({ screen }) => {
  await openLanguagePickerFromHome(screen);
  await screen.getByTestId('language-option-es-MX').tap();
  await closeLanguagePicker(screen);

  await screen.getByTestId('tab-settings').tap();
  await expect(screen.getByTestId('settings-include-english-switch')).toBeVisible();
  await screen.getByTestId('settings-story-language-row').tap();
  await expect(screen.getByTestId('language-picker-modal')).toBeVisible();
  await screen.getByTestId('language-option-en').tap();
  await closeLanguagePicker(screen);

  await expect(screen.getByTestId('settings-include-english-switch')).toBeHidden();
  await screen.getByTestId('tab-home').tap();
  await expect(screen.getByTestId('language-pill-button')).toHaveText('EN');
});
