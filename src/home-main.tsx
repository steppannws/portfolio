import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/home.css';
import { Home } from './components/home/Home';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Home />
  </StrictMode>
);
