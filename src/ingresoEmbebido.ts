// Ingreso automático cuando ToolTrack se abre DENTRO de Gestión Técnica (pestaña "Herramientas").
//
// Solo actúa si ToolTrack está dentro de un iframe; en su propio link y en la app de escritorio no
// hace nada. Si no hay sesión, avisa a la página contenedora ("tooltrack:ready"); Gestión Técnica
// responde con un pase de ingreso (custom token) emitido por su servidor para la cuenta de ToolTrack
// con el mismo correo. Solo se aceptan mensajes de los orígenes de Gestión Técnica listados abajo.
import { onAuthStateChanged, signInWithCustomToken } from 'firebase/auth';
import { auth } from './firebase';

const ORIGENES_PERMITIDOS = [
  'https://gestion-tecnica.vercel.app',
  'http://localhost:3000',
];

export function iniciarIngresoEmbebido(): void {
  if (typeof window === 'undefined' || window.parent === window) return;

  window.addEventListener('message', async (event: MessageEvent) => {
    if (!ORIGENES_PERMITIDOS.includes(event.origin) || event.source !== window.parent) return;
    const data = event.data as { type?: string; token?: unknown } | null;
    if (data?.type !== 'tooltrack:auth' || typeof data.token !== 'string') return;
    if (auth.currentUser) return; // ya hay sesión
    try {
      await signInWithCustomToken(auth, data.token);
    } catch (err) {
      console.error('Ingreso automático desde Gestión Técnica falló:', err);
    }
  });

  // Se avisa cada vez que no hay sesión (al cargar y al cerrar sesión). No viaja nada sensible:
  // '*' solo porque el aviso no contiene datos.
  onAuthStateChanged(auth, (user) => {
    if (!user) window.parent.postMessage({ type: 'tooltrack:ready' }, '*');
  });
}
