import {hydrateRoot} from 'react-dom/client'
import Root from './Root'
import '@fontsource-variable/inter/index.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './style.css'

hydrateRoot(document.getElementById('root'), <Root />)
