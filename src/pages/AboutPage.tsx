import { IonContent, IonPage } from '@ionic/react';
import React from 'react';

import Navbar from '../components/Navbar';

const AboutPage: React.FC = () => {
  return (
    <IonPage>
      <Navbar />
      <IonContent>
        <main className="container py-4">
          <div className="mb-4">
            <span className="badge bg-primary-subtle text-primary-emphasis mb-1">Desarrollo de Interfaces · DAM2</span>
            <h1 className="h3 fw-bold text-dark mb-1">Acerca del Proyecto</h1>
            <p className="text-secondary mb-0">
              Aplicación SPA de gestión corporativa de clientes conectada en tiempo real a Supabase y desplegada en
              Vercel.
            </p>
          </div>

          <div className="card border-0 shadow-sm rounded-3 mb-4">
            <div className="card-body p-4">
              <h2 className="h5 fw-bold text-dark mb-3">Descripción Técnica</h2>
              <p className="text-secondary mb-3">
                <strong>AppClientesReact</strong> es una interfaz web reactiva desarrollada con{' '}
                <strong>React 19</strong>, <strong>Ionic Framework 9</strong>, <strong>TypeScript</strong> y{' '}
                <strong>Bootstrap 5</strong>, conectada mediante el SDK oficial <code>@supabase/supabase-js</code> a una
                base de datos relacional <strong>PostgreSQL en Supabase</strong>.
              </p>
              <div className="row g-3">
                <div className="col-12 col-md-4">
                  <div className="p-3 bg-light rounded-3 h-100 border">
                    <h3 className="h6 fw-bold text-primary mb-1">1. Conexión BaaS Segura</h3>
                    <p className="small text-secondary mb-0">
                      Variables de entorno con prefijo <code>VITE_</code> aisladas en <code>.env</code> local y en el
                      panel de producción de Vercel.
                    </p>
                  </div>
                </div>
                <div className="col-12 col-md-4">
                  <div className="p-3 bg-light rounded-3 h-100 border">
                    <h3 className="h6 fw-bold text-primary mb-1">2. Navegación SPA</h3>
                    <p className="small text-secondary mb-0">
                      Enrutamiento declarativo sin recarga entre las vistas <em>Ver clientes</em>,{' '}
                      <em>Añadir clientes</em> y <em>About</em>.
                    </p>
                  </div>
                </div>
                <div className="col-12 col-md-4">
                  <div className="p-3 bg-light rounded-3 h-100 border">
                    <h3 className="h6 fw-bold text-primary mb-1">3. Persistencia Real</h3>
                    <p className="small text-secondary mb-0">
                      Operaciones asíncronas <code>SELECT</code> e <code>INSERT</code> sobre la tabla{' '}
                      <code>clients</code> con políticas Row Level Security (RLS).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-12 col-lg-6">
              <div className="card border-0 shadow-sm rounded-3 h-100">
                <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                  <h2 className="h6 fw-bold text-dark mb-0">Arquitectura del Sistema (Imagen WebP)</h2>
                  <span className="badge text-bg-success">Formato .webp</span>
                </div>
                <div className="card-body p-3 d-flex flex-column justify-content-center">
                  <img
                    src="/crm-architecture.webp"
                    alt="Diagrama de arquitectura React + Supabase + Vercel en formato WebP"
                    className="img-fluid rounded-2 border"
                  />
                  <p className="small text-muted mt-2 mb-0">
                    Recurso gráfico estático optimizado en formato <code>image/webp</code> de última generación para
                    reducir el peso de transferencia en web.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="card border-0 shadow-sm rounded-3 h-100">
                <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                  <h2 className="h6 fw-bold text-dark mb-0">Vídeo Explicativo: Supabase BaaS (YouTube)</h2>
                  <span className="badge text-bg-danger">YouTube Embed</span>
                </div>
                <div className="card-body p-3 d-flex flex-column justify-content-center">
                  <div className="ratio ratio-16x9 rounded-2 overflow-hidden border">
                    <iframe
                      src="https://www.youtube.com/embed/zBZgdTb-dns"
                      title="Supabase in 100 Seconds - Vídeo de YouTube"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                  <p className="small text-muted mt-2 mb-0">
                    Introducción técnica a Supabase (PostgreSQL, API REST autogenerada y seguridad RLS) integrada
                    mediante <code>iframe</code> responsivo 16:9.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </IonContent>
    </IonPage>
  );
};

export default AboutPage;
