// src/App.jsx
import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom'; // Importa Routes, Route y Link
import Navegacion from './components/Navegacion';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import BotonPrimario from './components/BotonPrimario';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [showUserForm, setShowUserForm] = useState(false);
  const [userActionTrigger, setUserActionTrigger] = useState(0);

  const handleEditUser = (user) => {
    setCurrentUser(user);
    setShowUserForm(true);
  };

  const handleSaveUser = () => {
    setCurrentUser(null);
    setShowUserForm(false);
    setUserActionTrigger(prev => prev + 1);
  };

  const handleCancelEdit = () => {
    setCurrentUser(null);
    setShowUserForm(false);
  };

  return (
    <div className='min-h-screen flex flex-col items-center bg-gray-100 p-4'>
      {/* Modifica la Navegación para usar Link en lugar de <a> */}
      <nav className="bg-blue-800 p-4 shadow-md w-full">
        <div className="container mx-auto flex items-center justify-between">
          <Link to="/" className="text-white text-2xl font-bold hover:text-blue-200 transition duration-300">
            Mi tienda online
          </Link>
          <div className="flex space-x-6">
            <Link to="/" className="text-white hover:text-blue-200 text-lg transition duration-300">Inicio</Link>         
            <Link to="/usuarios" className="text-white hover:text-blue-200 text-lg transition duration-300">Usuarios</Link>         
            <Link to="/productos" className="text-white hover:text-blue-200 text-lg transition duration-300">Productos</Link>
            <Link to="/ofertas" className="text-white hover:text-blue-200 text-lg transition duration-300">Ofertas</Link>
            <Link to="/contacto" className="text-white hover:text-blue-200 text-lg transition duration-300">Contacto</Link>
          </div>
        </div>
      </nav>

      <main className='flex flex-col items-center p-4 w-full max-w-7xl mx-auto'>
        <Routes> {/* Define tus rutas aquí */}
          <Route path="/" element={
            <>
              <h1 className='text-5xl font-extrabold text-blue-700 mb-8'>Nuestra tienda online</h1>
              <h2 className='text-4xl font-bold text-gray-800 mt-12 mb-8'>Nuestros productos</h2>
              {/* Aquí iría el contenido de tu página de inicio, como TarjetaProducto */}
              {/* Por ahora, dejaremos un placeholder simple para el inicio */}
              <p className='mt-12 text-gray-600'>Bienvenido a la tienda. ¡Explora nuestra selección!</p>
              {/* Si quieres que las tarjetas de producto estén en la raíz, ponlas aquí */}
            </>
          } />

          <Route path="/usuarios" element={
            <>
              <h1 className='text-5xl font-extrabold text-blue-700 mb-8'>Gestión de Usuarios</h1>
              {!showUserForm && (
                <div className="mb-8">
                  <BotonPrimario texto="Crear Nuevo Usuario" onClick={() => setShowUserForm(true)} />
                </div>
              )}
              {showUserForm && (
                <UserForm
                  currentUser={currentUser}
                  onSave={handleSaveUser}
                  onCancel={handleCancelEdit}
                />
              )}
              <UserList
                onEditUser={handleEditUser}
                onUserCreatedOrUpdated={userActionTrigger}
              />
            </>
          } />

          {/* Puedes añadir más rutas si las necesitas, por ejemplo para productos, ofertas, etc. */}
          <Route path="/productos" element={<h2 className='text-4xl font-bold text-gray-800 mt-12 mb-8'>Página de Productos</h2>} />
          {/* ... otras rutas */}

          {/* Ruta de fallback para 404 - no match */}
          <Route path="*" element={<h2 className='text-4xl font-bold text-gray-800 mt-12 mb-8 text-red-500'>404 - Página no encontrada</h2>} />

        </Routes>
      </main>
    </div>
  );
}

export default App;