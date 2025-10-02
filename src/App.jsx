
import React from 'react';
import HeaderClient from './assets/Client/HeaderClient.jsx';
import Routelist from './Routes/Route';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      <HeaderClient />
      <Routes>
         {
          Routelist().map((route, index) => (
            <Route key={index} path={route.path} element={route.element} />
          ))}
      </Routes>
    </>
  );
}
export default App;
