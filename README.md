# Flores Agregados — Sistema de Control

Aplicación web para llevar el control del negocio de agregados: ventas, gastos,
compras de material (stock), préstamos y un resumen general.

## Secciones

- **Dashboard**: vista rápida del estado del negocio.
- **Ventas**: registro de ventas por cliente y material.
- **Gastos**: registro de gastos del día a día.
- **Stock**: compras de material y existencias.
- **Préstamos**: control de préstamos otorgados.
- **Resumen**: totales y balance.
- **Configuración**: capital inicial, días laborables y otros ajustes.

## Cómo usarla

No necesita instalación ni servidor: abre `index.html` en el navegador.

## Datos y sincronización

- Los datos se guardan en el navegador (`localStorage`).
- Si hay conexión, se sincronizan con Firebase Realtime Database
  (la URL está definida en `db.js`). El indicador de la barra muestra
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
