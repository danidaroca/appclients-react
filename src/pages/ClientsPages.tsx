import { IonContent, IonPage, useIonViewWillEnter } from '@ionic/react';
import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import Navbar from '../components/Navbar';
import type { Client } from '../interfaces/Client';
import { getClients } from '../services/ClientsService';

const ClientsPages: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadClients = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getClients();
      setClients(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudieron cargar los clientes desde Supabase.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getClients()
      .then((data) => {
        if (active) setClients(data);
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'No se pudieron cargar los clientes desde Supabase.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useIonViewWillEnter(() => {
    void loadClients();
  });

  return (
    <IonPage>
      <Navbar />
      <IonContent>
        <main className="container py-4">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
            <div>
              <span className="badge bg-primary-subtle text-primary-emphasis mb-1">
                Supabase PostgreSQL · Tabla clients
              </span>
              <h1 className="h3 fw-bold text-dark mb-0">Listado de Clientes</h1>
            </div>
            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                onClick={() => void loadClients()}
                disabled={loading}
              >
                {loading ? 'Cargando...' : 'Actualizar'}
              </button>
              <Link to="/clients/new" className="btn btn-primary btn-sm fw-semibold">
                + Añadir cliente
              </Link>
            </div>
          </div>

          {error && (
            <div className="alert alert-danger" role="alert">
              <strong>Error de conexión:</strong> {error}
            </div>
          )}

          <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
            <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center border-bottom">
              <span className="fw-semibold text-secondary">Clientes registrados en tiempo real</span>
              <span className="badge rounded-pill text-bg-primary">
                {clients.length} {clients.length === 1 ? 'cliente' : 'clientes'}
              </span>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th scope="col" className="ps-3">
                      ID
                    </th>
                    <th scope="col">Nombre</th>
                    <th scope="col">Email</th>
                    <th scope="col">Teléfono</th>
                    <th scope="col">Empresa</th>
                    <th scope="col" className="pe-3">
                      Fecha de alta
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {loading && clients.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-5 text-muted">
                        Consultando clientes en Supabase...
                      </td>
                    </tr>
                  ) : clients.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-5 text-muted">
                        No hay clientes registrados todavía.
                      </td>
                    </tr>
                  ) : (
                    clients.map((client) => (
                      <tr key={client.id ?? client.email}>
                        <td className="ps-3 fw-semibold text-secondary">#{client.id}</td>
                        <td className="fw-semibold text-dark">{client.name}</td>
                        <td>
                          <a href={`mailto:${client.email}`} className="text-decoration-none">
                            {client.email}
                          </a>
                        </td>
                        <td>{client.phone}</td>
                        <td>
                          <span className="badge bg-light text-dark border">{client.company}</span>
                        </td>
                        <td className="pe-3 text-muted small">
                          {client.created_at ? new Date(client.created_at).toLocaleDateString('es-ES') : '-'}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </IonContent>
    </IonPage>
  );
};

export default ClientsPages;
