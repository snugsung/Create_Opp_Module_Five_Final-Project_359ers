import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './components/app/App'
import './index.css'
import '../scss/custom.scss'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
