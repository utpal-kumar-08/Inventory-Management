import React from 'react'
import ReactDOM from 'react-dom/client'
<<<<<<< HEAD
=======
// Remove this line: import { BrowserRouter } from 'react-router-dom'
>>>>>>> master
import App from './App.jsx'
import './index.css'

// redux application level configuration
import { Provider } from "react-redux";
import store from './redux/store.jsx';

<<<<<<< HEAD
// toastconatiner for notification
=======
// toastcontainer for notification
>>>>>>> master
import { ToastContainer } from "react-toastify";
import "react-toastify/ReactToastify.css";

// document root created by using react (virtual DOM)
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
<<<<<<< HEAD
=======
      {/* Remove BrowserRouter wrapper */}
>>>>>>> master
      <ToastContainer />
      <App />
    </Provider>
  </React.StrictMode>,
)
