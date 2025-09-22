import React from 'react'; 
import { Menubar } from 'primereact/menubar';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import 'primeicons/primeicons.css';


import Principal from './components/Principal';
import About from './components/About';

function App() {

  const items = [
      {
          label: 'Principal',
          icon: 'pi pi-fw pi-home',
          command: () => { window.location.href = "/"; }
      },
      {
          label: 'About',
          icon: 'pi pi-fw pi-info-circle',
          command: () => { window.location.href = "/about"; }
      }
  ];

  return (
    <>
      <Router>
        {/* Menú de navegación */}
        <div className="card">
          <Menubar model={items} />
        </div>


        {/* Definición de rutas */}
        <Routes>
          <Route path="/" element={<Principal />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
