import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { MotionConfig } from 'motion/react'
import '@fontsource/marcellus'
import '@fontsource-variable/hanken-grotesk'
import './styles.css'
import { routes } from './App'

const root = document.getElementById('root')
if (!root) throw new Error('index.html is missing the #root element')

createRoot(root).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <RouterProvider router={createBrowserRouter(routes)} />
    </MotionConfig>
  </StrictMode>,
)
