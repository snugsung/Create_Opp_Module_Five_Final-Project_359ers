<<<<<<< HEAD
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './components/app/App'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
=======
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./components/app/App";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
>>>>>>> new_products

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
