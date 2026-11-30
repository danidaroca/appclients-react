import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import React from 'react';
import { expect, test, vi } from 'vitest';

import App from './App';

vi.mock('./services/ClientsService', () => ({
  getClients: vi.fn().mockResolvedValue([
    {
      id: 1,
      name: 'Laura Gómez Ruiz',
      email: 'laura.gomez@acmecorp.es',
      phone: '+34 612 345 678',
      company: 'Acme Corp',
      created_at: '2026-11-30T10:00:00Z',
    },
  ]),
  createClientRecord: vi.fn().mockResolvedValue({
    id: 4,
    name: 'Elena Torres',
    email: 'elena@novacloud.es',
    phone: '+34 600 111 222',
    company: 'NovaCloud',
  }),
}));

vi.mock('./config/supabase', () => ({
  supabaseUrl: 'https://lnrxjjlgnsfhqqxhbpgz.supabase.co',
  supabase: {},
  verifySupabaseConnection: vi.fn().mockResolvedValue(undefined),
}));

test('renders navbar links, loads clients table and navigates across pages', async () => {
  render(<App />);

  expect(await screen.findByRole('link', { name: 'Ver clientes' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Añadir clientes' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();

  await waitFor(() => {
    expect(screen.getByText('Laura Gómez Ruiz')).toBeInTheDocument();
  });

  fireEvent.click(screen.getByRole('link', { name: 'Añadir clientes' }));
  await waitFor(() => {
    expect(screen.getByText('Añadir Nuevo Cliente')).toBeInTheDocument();
  });

  fireEvent.click(screen.getByRole('link', { name: 'About' }));
  await waitFor(() => {
    expect(screen.getByText('Acerca del Proyecto')).toBeInTheDocument();
  });
});
