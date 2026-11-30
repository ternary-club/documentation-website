import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { devices, expect, test, type Page } from '@playwright/test';

type SourceIsa = {
  instructions: { mnemonic: string }[];
  faults: { name: string }[];
  hostCalls: { name: string }[];
};

const taylor = process.env.TAYLOR_DIR ?? '../taylor';
const isa: SourceIsa = JSON.parse(readFileSync(resolve(taylor, 'spec/isa.json'), 'utf8'));

async function runDemo(page: Page) {
  const run = page.getByTestId('demo-run');
  await expect(run).toBeEnabled();
  await run.click();
}

test('home page renders its sections', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Ternary Club' })).toBeVisible();
  await expect(page.getByRole('heading', { name: '100% ternary' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Live demo' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Getting started' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Downloads and images' })).toBeVisible();
  await expect(page.locator('a[href="https://github.com/ternary-club/taylor/releases/latest"]')).toBeVisible();
  await expect(page.locator('a[href="https://ternary-play.cdias.dev"]').first()).toBeVisible();
});

test('live demo runs hello world and reruns an edited program', async ({ page }) => {
  await page.goto('/');
  await runDemo(page);
  await expect(page.getByTestId('demo-output')).toHaveText('Hello, ternary world!\n');
  await expect(page.getByTestId('demo-status')).toContainText('Exited with status 0');

  const source = page.getByTestId('demo-source');
  const edited = (await source.inputValue()).replace('Hello, ternary world!', 'Terry says hi!').replace('22', '15');
  await source.fill(edited);
  await runDemo(page);
  await expect(page.getByTestId('demo-output')).toHaveText('Terry says hi!\n');
});

test('live demo reports assembly errors', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('demo-source').fill('Start\n    3a = = 1\n');
  await runDemo(page);
  await expect(page.getByTestId('demo-errors')).toBeVisible();
});

test('instruction reference lists every instruction, fault and host call', async ({ page }) => {
  await page.goto('/docs/reference/isa');
  for (const { mnemonic } of isa.instructions) {
    await expect(page.locator(`tr[data-mnemonic="${mnemonic}"]`)).toHaveCount(1);
  }
  await expect(page.locator('tr[data-mnemonic]')).toHaveCount(isa.instructions.length);
  await page.goto('/docs/reference/machine');
  for (const { name } of isa.faults) {
    await expect(page.locator(`tr[data-fault="${name}"]`)).toHaveCount(1);
  }
  await page.goto('/docs/reference/host-calls');
  for (const { name } of isa.hostCalls) {
    await expect(page.locator(`tr[data-host-call="${name}"]`)).toHaveCount(1);
  }
});

test('locale switch moves to the Portuguese site', async ({ page }) => {
  await page.goto('/');
  await page.locator('.navbar__item.dropdown').filter({ hasText: 'English' }).hover();
  await page.getByRole('link', { name: 'Português' }).click();
  await expect(page).toHaveURL(/\/pt-BR\/?$/);
  await expect(page.getByRole('heading', { name: '100% ternário' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Demonstração ao vivo' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
});

test('Portuguese pages are translated and complete', async ({ page }) => {
  await page.goto('/pt-BR/docs/reference/isa');
  await expect(page.getByRole('heading', { level: 1, name: 'Conjunto de instruções da TAYLOR' })).toBeVisible();
  await expect(page.locator('tr[data-mnemonic]')).toHaveCount(isa.instructions.length);
  await expect(page.locator('tr[data-mnemonic="HALT"]')).toContainText('Encerra com status de saída 0.');
});

test('Portuguese live demo runs the real toolchain', async ({ page }) => {
  await page.goto('/pt-BR/');
  await page.getByTestId('demo-run').click();
  await expect(page.getByTestId('demo-output')).toHaveText('Hello, ternary world!\n');
  await expect(page.getByTestId('demo-status')).toContainText('Encerrou com status 0');
});

for (const [prefix, terryTitle] of [['', 'Generated TERRY'], ['/pt-BR', 'TERRY gerado']]) {
  test(`${prefix || '/en'} TRUMAN tutorial shows the compiler's TERRY and the program output`, async ({ page }) => {
    await page.goto(`${prefix}/docs/tutorials/truman-program`);
    const program = page.locator('[data-program="squares"]');
    await expect(program).toContainText('squares.tru');
    await expect(program).toContainText(terryTitle);
    await expect(program).toContainText('Fsquare');
    await expect(program).toContainText('# for i = 1 to limit do');
    await expect(program).toContainText('5 25');
  });
}

test.describe('phone viewport', () => {
  const { defaultBrowserType: _browser, ...phone } = devices['Pixel 7'];
  test.use(phone);

  for (const path of ['/', '/docs/reference/isa', '/docs/tutorials/first-program', '/docs/tutorials/truman-program', '/about', '/pt-BR/']) {
    test(`${path} has no horizontal overflow`, async ({ page }) => {
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test('live demo works on a phone', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('demo-run').click();
    await expect(page.getByTestId('demo-output')).toHaveText('Hello, ternary world!\n');
  });
});
