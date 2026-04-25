# Documentación técnica del front-end de APIFamilia

## Resumen
Este documento explica la implementación en el front-end de Google Sign-In para la aplicación Angular APIFamilia. Describe los archivos modificados, el código agregado y cómo funciona el flujo de inicio de sesión del lado del cliente.

## Archivos involucrados
- `src/index.html`
- `src/app/integrantes/integrantes.html`
- `src/app/integrantes/integrantes.ts`

## 1) `src/index.html`

### Propósito
Cargar la librería de Google Sign-In y proporcionar el client ID OAuth al front-end.

### Código agregado
```html
<!-- Google Sign-In -->
<meta name="google-signin-client_id" content="307422728773-71ja7tk2vir1l5mf7jght6pqgarfho65.apps.googleusercontent.com">
<script src="https://apis.google.com/js/platform.js" async defer></script>
```

### Explicación
- La etiqueta `meta` registra el client ID de Google OAuth que usa el widget de Google Sign-In.
- La etiqueta `script` carga la librería antigua de Google Sign-In (`platform.js`).
- Esto habilita el botón `<div class="g-signin2">` y el objeto global `gapi`.

## 2) `src/app/integrantes/integrantes.html`

### Propósito
Agregar el botón de inicio de sesión de Google dentro del menú de la aplicación (navbar).

### Código agregado
```html
<ul class="navbar-nav ms-auto">
  <li class="nav-item">
    <div class="g-signin2" data-onsuccess="onSignIn" data-theme="dark" data-width="200" data-height="50" data-longtitle="true"></div>
  </li>
</ul>
```

### Explicación
- El `div` con `g-signin2` es renderizado por la librería de Google como un botón de login.
- `data-onsuccess="onSignIn"` le indica a Google qué función JavaScript debe invocar después de un inicio de sesión exitoso.
- `data-theme`, `data-width`, `data-height` y `data-longtitle` controlan la apariencia del botón.
- El botón está dentro de la navbar para que aparezca como parte del menú de la aplicación.

## 3) `src/app/integrantes/integrantes.ts`

### Propósito
Inicializar la API de Google y definir el callback de inicio de sesión en el componente Angular.

### Código agregado
```ts
declare let window: any;
declare let gapi: any;

@Component({
  selector: 'app-integrantes',
  templateUrl: './integrantes.html',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class IntegrantesComponent implements OnInit {
  // ... estado del componente ...

  ngOnInit() {
    // Inicializar Google Sign-In
    gapi.load('auth2', () => {
      gapi.auth2.init({
        client_id: '307422728773-71ja7tk2vir1l5mf7jght6pqgarfho65.apps.googleusercontent.com'
      });
    });

    // Función de callback para el sign-in
    window.onSignIn = (googleUser: any) => {
      console.log('Google Sign-In Success:', googleUser);
      const profile = googleUser.getBasicProfile();
      console.log('ID: ' + profile.getId());
      console.log('Name: ' + profile.getName());
      console.log('Email: ' + profile.getEmail());
    };
  }

  // ... otros métodos del componente ...
}
```

### Explicación
- `declare let gapi: any;` permite que TypeScript use el objeto global `gapi` inyectado por `platform.js`.
- `gapi.load('auth2', ...)` carga el módulo de autenticación de Google.
- `gapi.auth2.init(...)` inicializa el cliente con el mismo `client_id` usado en `index.html`.
- `window.onSignIn` recibe el objeto del usuario autenticado por Google.
- El callback obtiene los datos del perfil del usuario y los muestra en la consola del navegador.

## 4) Qué ocurre en el flujo del front-end

1. El navegador carga `index.html`.
2. `platform.js` se carga, habilitando Google Sign-In.
3. Angular renderiza la navbar y el contenedor del botón `g-signin2`.
4. Google transforma el `<div class="g-signin2">` en un botón de inicio de sesión.
5. El usuario hace clic en el botón y se autentica con Google.
6. Google llama a `window.onSignIn` después de una autenticación exitosa.
7. El componente registra los datos del usuario en la consola.

## 5) Notas importantes

- No se utiliza un formulario HTML (`<form>`) en esta implementación.
- El proceso de inicio de sesión es manejado por el widget de Google en el cliente y por callbacks de JavaScript.
- El `client_id` es información pública que utiliza la librería de Google; el secreto del cliente no se requiere en el navegador.
- Esta configuración usa la API antigua de Google Sign-In (`platform.js`), que funciona para desarrollo local.

## 6) Siguientes pasos para un entorno de producción

Para una aplicación lista para producción, se debería:
- Pasar a Google Identity Services / flujo OAuth 2.0 con código de autorización.
- Proteger los tokens sensibles en el backend.
- Agregar manejo de errores y retroalimentación de usuario además de `console.log`.
- Guardar el estado del usuario autenticado en el componente Angular.

---

Archivo generado: `GOOGLE_SIGNIN_FRONTEND_TECHNICAL.md`
