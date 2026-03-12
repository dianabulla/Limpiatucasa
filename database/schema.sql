CREATE DATABASE IF NOT EXISTS limpiatucasa_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE limpiatucasa_db;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  correo VARCHAR(120) NOT NULL UNIQUE,
  clave_hash VARCHAR(255) NOT NULL,
  rol ENUM('admin', 'cliente') NOT NULL DEFAULT 'cliente',
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS clientes (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  telefono VARCHAR(30) NOT NULL,
  direccion VARCHAR(180) NOT NULL,
  barrio VARCHAR(120) NOT NULL,
  correo VARCHAR(120) NULL,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS profesionales (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  telefono VARCHAR(30) NOT NULL,
  direccion VARCHAR(180) NOT NULL,
  experiencia VARCHAR(255) NOT NULL,
  foto_url VARCHAR(255) NULL,
  activo TINYINT(1) NOT NULL DEFAULT 1,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS servicios (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  descripcion TEXT NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  activo TINYINT(1) NOT NULL DEFAULT 1,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS agendamientos (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  cliente_id INT UNSIGNED NOT NULL,
  servicio_id INT UNSIGNED NOT NULL,
  profesional_id INT UNSIGNED NULL,
  fecha DATE NOT NULL,
  hora TIME NOT NULL,
  estado ENUM('Pendiente','Confirmado','Pagado','Realizado','Rechazado') NOT NULL DEFAULT 'Pendiente',
  notas VARCHAR(255) NULL,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_agendamientos_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE,
  CONSTRAINT fk_agendamientos_servicio FOREIGN KEY (servicio_id) REFERENCES servicios(id),
  CONSTRAINT fk_agendamientos_profesional FOREIGN KEY (profesional_id) REFERENCES profesionales(id) ON DELETE SET NULL
);

INSERT INTO servicios (nombre, descripcion, precio) VALUES
('Limpieza General', 'Mantenimiento basico semanal para el hogar.', 50000),
('Limpieza Profunda', 'Limpieza detallada en todas las areas.', 90000),
('Lavado de Vidrios', 'Ventanas y puertas de vidrio sin marcas.', 40000),
('Plan Eco', 'Limpieza con productos biodegradables.', 70000),
('Desinfeccion Antibacterial', 'Desinfeccion para eliminar bacterias y virus.', 100000),
('Limpieza Post Evento', 'Limpieza completa despues de eventos.', 120000)
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);

INSERT INTO profesionales (nombre, telefono, direccion, experiencia, foto_url) VALUES
('Maria Lopez', '3214567890', 'Calle 10 #25-30', '3 anos en limpieza de hogares', 'https://randomuser.me/api/portraits/women/44.jpg'),
('Carlos Perez', '3129876543', 'Carrera 15 #45-20', '5 anos en limpieza de oficinas', 'https://randomuser.me/api/portraits/men/45.jpg'),
('Laura Gomez', '3106547890', 'Av. Siempre Viva 742', '2 anos en aseo de apartamentos', 'https://randomuser.me/api/portraits/women/55.jpg');

INSERT INTO usuarios (nombre, correo, clave_hash, rol)
VALUES ('Administrador', 'admin@limpiatucasa.local', SHA2('admin123', 256), 'admin')
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);
