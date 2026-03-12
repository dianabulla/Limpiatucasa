# Limpia tu Casa - Configuracion local (XAMPP)

## 1) Crear base de datos en phpMyAdmin

1. Inicia Apache y MySQL en XAMPP Control Panel.
2. Abre: http://localhost/phpmyadmin
3. Ve a Importar.
4. Selecciona el archivo: `database/schema.sql`
5. Ejecuta la importacion.

Esto crea la base `limpiatucasa_db`, tablas y datos semilla.

## 2) Estructura por responsabilidades

- HTML (solo vista): paginas en raiz, `vistas/` y `admin/`.
- JS (solo cliente): archivos en `scripts/`.
- PHP (solo API): endpoints en `apis/`.
- PHP (modelo y utilidades): `models/`.
- PHP (logica de negocio): `controlers/`.
- SQL: `database/schema.sql`.

## 3) Endpoints disponibles

- GET `http://localhost/limpiatucasa/apis/services.php`
- GET `http://localhost/limpiatucasa/apis/professionals.php`
- GET `http://localhost/limpiatucasa/apis/clients.php`
- GET `http://localhost/limpiatucasa/apis/bookings.php`
- POST `http://localhost/limpiatucasa/apis/bookings.php`
- PATCH `http://localhost/limpiatucasa/apis/bookings.php`
- GET/POST/DELETE `http://localhost/limpiatucasa/apis/auth.php`

## 4) Probar flujo principal

1. Abre: http://localhost/limpiatucasa/servicios.html
2. Clic en Reservar para ir a agendamiento.
3. Completa y envia el formulario.
4. Revisa el panel admin:
   - http://localhost/limpiatucasa/admin/servicios_agendados.html
   - http://localhost/limpiatucasa/admin/admin_clientes.html

## 4.1) Login funcional

1. Abre: http://localhost/limpiatucasa/vistas/login.html
2. Inicia sesion con:
   - correo: admin@limpiatucasa.local
   - clave: admin123
3. Si la sesion es valida y rol admin, redirige a `admin/panel_admin.html`.
4. Las pantallas admin y endpoints protegidos verifican sesion activa.

## 5) Credenciales semilla

Usuario admin inicial (tabla `usuarios`):

- correo: admin@limpiatucasa.local
- clave_hash: SHA2('admin123', 256)

Nota: el login visual esta conectado al endpoint `apis/auth.php` con sesion PHP.

## 6) Configuracion de conexion (opcional)

El archivo `models/database.php` usa por defecto:

- DB_HOST=127.0.0.1
- DB_PORT=3306
- DB_NAME=limpiatucasa_db
- DB_USER=root
- DB_PASS=(vacio)

Si tu XAMPP usa otra clave en root, ajusta `DB_PASS` en ese archivo.
