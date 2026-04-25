# Documentación del proyecto APIFamilia

## Qué API se usó
La API usada es el backend Spring Boot ubicado en la carpeta `api-familia`.

## Qué hace la API
- Guarda la información de cada integrante de la familia en MySQL.
- Devuelve la lista de integrantes guardados.
- Se conecta a la base de datos `bd_exm`.
- Incluye autenticación con Google OAuth2.

## Endpoints disponibles
- `GET http://localhost:8080/api/familia`
  - Devuelve todos los integrantes (requiere autenticación).
- `POST http://localhost:8080/api/familia`
  - Guarda un nuevo integrante (requiere autenticación).
  - Recibe un JSON con los campos:
    - `nombre`
    - `apellido`
    - `fechaNacimiento`
    - `telefono`
    - `direccion`
    - `parentesco`
    - `sexo`
    - `nacionalidad`
- `GET http://localhost:8080/api/user`
  - Devuelve información del usuario autenticado.
- `GET http://localhost:8080/oauth2/authorization/google`
  - Inicia el flujo de login con Google.

## Cómo se agregó la información
1. El frontend Angular captura los datos en el formulario de `src/app/integrantes/integrantes.html`.
2. El componente `src/app/integrantes/integrantes.ts` mantiene el objeto `integrante` y llama a `guardar()` cuando se envía el formulario.
3. `IntegranteService` en `src/app/services/integrante.ts` envía los datos a la API con:
   - `this.http.post('http://localhost:8080/api/familia', integrante)`
4. El backend recibe el JSON y lo guarda en la tabla `familia` usando Spring Data JPA.

## Autenticación con Google
- Usa Spring Security OAuth2 Client.
- Requiere credenciales de Google Console.
- Al iniciar sesión, muestra "Bienvenido Jahir" y carga la lista de familia.

## Configuración de Google OAuth2
1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un proyecto o selecciona uno existente
3. Habilita la API de Google+ API
4. Crea credenciales OAuth 2.0 (ID de cliente y secreto)
5. Agrega `http://localhost:8080/login/oauth2/code/google` como URI de redireccionamiento autorizada
6. Actualiza `application.properties` con tu `client-id` y `client-secret`

## Qué base de datos usa
- MySQL
- Base de datos: `bd_exm`
- Tabla: `familia`

## Cómo probarlo
### Backend
Desde la carpeta `api-familia`:
```bash
cd /Users/jahirazaelbarreiroperez/Desktop/APIFamilia/api-familia
mvn spring-boot:run
```
O si ya está empaquetado:
```bash
java -jar target/api-familia-0.0.1-SNAPSHOT.jar
```

### Frontend
Desde la carpeta principal del proyecto:
```bash
cd /Users/jahirazaelbarreiroperez/Desktop/APIFamilia
npm start
```

### Ver el dato en MySQL
Ejecuta:
```bash
mysql -u root -pcisco24Z -e "USE bd_exm; SELECT * FROM familia;"
```

## Flujo de autenticación
1. Usuario hace clic en "Iniciar Sesión con Google"
2. Se redirige a Google para autenticación
3. Google redirige de vuelta a la aplicación
4. Se muestra "Bienvenido Jahir" y se carga la lista de familia

## Ejemplo de registro de prueba
JSON enviado al endpoint POST:
```json
{
  "nombre":"Prueba",
  "apellido":"Familia",
  "fechaNacimiento":"2000-01-01",
  "telefono":"1234567890",
  "direccion":"Casa",
  "parentesco":"Hermano",
  "sexo":"Masculino",
  "nacionalidad":"Mexicana"
}
```

## Resumen
- La API usada es la que desarrollamos en clase con Spring Boot en `api-familia`.
- El almacenamiento se realiza en MySQL mediante JPA.
- El frontend Angular usa esa API para enviar y leer los datos.
- Se agregó autenticación con Google OAuth2.
- Al iniciar sesión, muestra "Bienvenido Jahir" y carga la familia.
