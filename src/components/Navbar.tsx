import { IonHeader } from '@ionic/react';
import React from 'react';
import { NavLink } from 'react-router-dom';

const navLinkClass = ({ isActive }: { isActive: boolean }): string =>
  `nav-link px-3 py-2 rounded-2 fw-semibold ${isActive ? 'bg-white text-primary shadow-sm' : 'text-white'}`;

const Navbar: React.FC = () => {
  return (
    <IonHeader className="ion-no-border shadow-sm">
      <nav
        className="navbar navbar-expand navbar-dark"
        style={{ background: 'linear-gradient(90deg, #0f172a 0%, #1d4ed8 100%)' }}
        aria-label="Navegación principal"
      >
        <div className="container py-1 d-flex flex-wrap align-items-center justify-content-between gap-2">
          <NavLink to="/clients" className="navbar-brand fw-bold d-flex align-items-center gap-2 m-0">
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-2 bg-white text-primary fw-bolder"
              style={{ width: 32, height: 32, fontSize: '0.95rem' }}
            >
              AC
            </span>
            <span>AppClientes</span>
          </NavLink>

          <ul className="navbar-nav d-flex flex-row align-items-center gap-1 m-0">
            <li className="nav-item">
              <NavLink to="/clients" end className={navLinkClass}>
                Ver clientes
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/clients/new" className={navLinkClass}>
                Añadir clientes
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about" className={navLinkClass}>
                About
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </IonHeader>
  );
};

export default Navbar;
