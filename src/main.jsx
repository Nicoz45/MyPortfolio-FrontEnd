import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AuthProvider, useAuth } from './context/AuthContext'
import { Children } from 'react'

console.log("El main se cargo")
createRoot(document.getElementById('root')).render(

    <BrowserRouter>
        <AuthProvider>
            <App />
        </AuthProvider>
    </BrowserRouter>
)
{/* <BrowserRouter>
        <AuthProvider>
            <App />
        </AuthProvider>
    </BrowserRouter> */}

