import { IonContent, IonPage } from '@ionic/react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import Navbar from '../components/Navbar';
import type { Client } from '../interfaces/Client';
import { createClientRecord } from '../services/ClientsService';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const NewClientsPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdClient, setCreatedClient] = useState<Client | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setCreatedClient(null);

    const payload = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim(),
    };

    if (!payload.name || !payload.email || !payload.phone || !payload.company) {
      setError('Todos los campos son obligatorios.');
      return;
    }

    if (!EMAIL_REGEX.test(payload.email)) {
      setError('Introduce una dirección de correo electrónico válida.');
      return;
    }

    setSubmitting(true);
    try {
      const inserted = await createClientRecord(payload);
      setCreatedClient(inserted);
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al insertar el cliente en Supabase.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <IonPage>
      <Navbar />
      <IonContent>
        <main className="container py-4">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-7">
              <div className="mb-4">
                <span className="badge bg-primary-subtle text-primary-emphasis mb-1">Operación INSERT · Supabase</span>
                <h1 className="h3 fw-bold text-dark mb-1">Añadir Nuevo Cliente</h1>
                <p className="text-secondary mb-0">
                  Completa los datos para registrar un nuevo cliente en la tabla <code>clients</code> de Supabase.
                </p>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              {createdClient && (
                <div
                  className="alert alert-success d-flex flex-wrap justify-content-between align-items-center gap-2"
                  role="status"
                >
                  <div>
                    <strong>¡Cliente insertado correctamente!</strong> Registro <code>#{createdClient.id}</code> (
                    {createdClient.name}) guardado en Supabase.
                  </div>
                  <Link to="/clients" className="btn btn-success btn-sm fw-semibold">
                    Ver en la tabla →
                  </Link>
                </div>
              )}

              <div className="card border-0 shadow-sm rounded-3">
                <div className="card-body p-4">
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="mb-3">
                      <label htmlFor="client-name" className="form-label fw-semibold">
                        Nombre completo
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        className="form-control"
                        placeholder="Ej. Elena Torres Vidal"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="client-email" className="form-label fw-semibold">
                        Correo electrónico
                      </label>
                      <input
                        id="client-email"
                        type="email"
                        className="form-control"
                        placeholder="Ej. elena.torres@empresa.es"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>

                    <div className="row g-3 mb-4">
                      <div className="col-12 col-md-6">
                        <label htmlFor="client-phone" className="form-label fw-semibold">
                          Teléfono
                        </label>
                        <input
                          id="client-phone"
                          type="tel"
                          className="form-control"
                          placeholder="Ej. +34 622 890 145"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-12 col-md-6">
                        <label htmlFor="client-company" className="form-label fw-semibold">
                          Empresa
                        </label>
                        <input
                          id="client-company"
                          type="text"
                          className="form-control"
                          placeholder="Ej. NovaCloud Solutions"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="d-flex justify-content-end gap-2">
                      <Link to="/clients" className="btn btn-outline-secondary">
                        Cancelar
                      </Link>
                      <button type="submit" className="btn btn-primary fw-semibold px-4" disabled={submitting}>
                        {submitting ? 'Guardando...' : 'Guardar cliente'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </main>
      </IonContent>
    </IonPage>
  );
};

export default NewClientsPage;
