# Flores Agregados — Sistema de Control

Aplicación web para llevar el control del negocio de agregados: ventas, gastos,
compras de material (stock) y un resumen general.

## Secciones

- **Dashboard**: vista rápida del estado del negocio.
- **Ventas**: registro de ventas por cliente y material.
- **Gastos**: registro de gastos del día a día.
- **Stock**: compras de material y existencias.
- **Resumen**: totales y balance.
- **Configuración**: capital inicial, estado de la sincronización y respaldo de datos.

## Cómo usarla

No necesita instalación ni servidor: abre `index.html` en el navegador.

## Datos y sincronización

- Los datos se guardan en el navegador (`localStorage`).
- Cada cambio se guarda primero en el dispositivo y queda en una cola; la cola se
  sube a Firebase Realtime Database (URL en `db.js`) cuando hay conexión. Lo
  anotado sin internet no se pierde: se sube solo cuando vuelve la señal. El indicador de la barra muestra
  **Firebase OK**, **Sincronizando...** o **Local**.

## Archivos

| Archivo      | Descripción                                        |
|--------------|----------------------------------------------------|
| `index.html` | Estructura de la interfaz.                         |
| `style.css`  | Estilos.                                           |
| `app.js`     | Lógica de la aplicación.                           |
| `db.js`      | Conexión con Firebase.                             |
| `_diag.js`   | Script de diagnóstico con Chrome sin interfaz.     |

> ⚠️ `_diag.js` crea registros de prueba (`DIAG_…`) y cambia la configuración
> en la base de datos de Firebase **real**. No lo ejecutes contra datos de
> producción.
