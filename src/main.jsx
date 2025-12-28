import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {Provider} from "react-redux"
import App from './App.jsx'
import Consumer from './Consumer.jsx'
import store from './Redux_tool/Store.js'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <Consumer/>
    <App />
  </Provider>,
)
