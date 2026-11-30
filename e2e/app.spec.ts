import { expect, test } from '@playwright/test';

test('navigates between Ver clientes, Añadir clientes and About', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Listado de Clientes' })).toBeVisible();

  await page.getByRole('link', { name: 'Añadir clientes' }).click();
  await expect(page.getByRole('heading', { name: 'Añadir Nuevo Cliente' })).toBeVisible();

  await page.getByRole('link', { name: 'About' }).click();
  await expect(page.getByRole('heading', { name: 'Acerca del Proyecto' })).toBeVisible();
});
