import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';

import './index.css';
import Root from './Layouts/Root';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root></Root>,
    children: [
      { index: true, element: <h1>This is Home Page</h1> },
      { path: '/shopnow', element: <h1>THis is ShopNow Page</h1> },
      { path: '/about', element: <h1>THis is About Page</h1> },
      { path: '/contect', element: <h1>THis is Contect Page</h1> },
      { path: '/blog', element: <h1>THis is Blog Page</h1> },
    ],
  },
]);

const root = document.getElementById('root');

ReactDOM.createRoot(root).render(<RouterProvider router={router} />);
