import React from 'react'
import Login from '../Log_Sign/Login';

export default function Routelist() {
  const routes = [
    { name: 'Login', path: '/login', element: <Login /> },
  ];

  return routes;
}
