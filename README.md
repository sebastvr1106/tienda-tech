# TiendaTech

Aplicación web full-stack para administrar y consultar el catálogo de una tienda de artículos tecnológicos.

**Asignatura:** Desarrollo Web · **Docente:** Pedro Daniel Ospina Arias · **Institución:** CUN

## Problema

Una tienda pequeña de tecnología necesita organizar sus productos por categoría y mantener actualizados precios y existencias desde un solo lugar.

## Alcance

- CRUD de categorías y de productos.
- Vistas: Inicio/Dashboard, Catálogo, Detalle de producto y Formulario de creación/edición.
- Diseño responsivo y validación en cliente y servidor.
- Fuera de alcance: pagos, carrito y cuentas de usuario.

## Stack

| Capa | Tecnología |
|---|---|
| Frontend | React (Vite) + Tailwind CSS |
| Backend | Node.js + Express |
| Base de datos | SQLite |
| Pruebas | Jest + Supertest, Postman |

## Arquitectura cliente-servidor

```mermaid
flowchart LR
    U[Usuario] --> F[Frontend<br>React + Tailwind]
    F -- HTTP / JSON --> R[Rutas Express]
    subgraph Backend
        R --> V[Validación]
        V --> C[Controladores]
        C --> M[Modelos]
    end
    M -- SQL --> D[(SQLite)]
```

## Modelo entidad-relación

```mermaid
erDiagram
    CATEGORIA ||--o{ PRODUCTO : agrupa
    CATEGORIA {
        int id PK
        string nombre UK
        string descripcion
    }
    PRODUCTO {
        int id PK
        int categoria_id FK
        string nombre
        string descripcion
        float precio
        int stock
        string imagen_url
    }
```

Reglas: el nombre de la categoría es único, el precio es mayor que 0, el stock no es negativo y no se puede eliminar una categoría que tenga productos.

## Matriz de roles

| Rol | Responsable | Tareas |
|---|---|---|
| Frontend | Jhon Sebastian Tovar Diaz | Vistas, componentes, consumo de la API |
| Backend | Jhon Sebastian Tovar Diaz | API REST, base de datos, validaciones |
| QA | Jhon Sebastian Tovar Diaz | Pruebas y evidencias |

## Cronograma

| Fecha | Actividad |
|---|---|
| 22 dic | Arquitectura y documentación inicial |
| 23 dic | Backend base y base de datos |
| 26 dic | CRUD de categorías y productos |
| 27 dic | Inicio y catálogo |
| 28 dic | Detalle y formulario |
| 29 dic | Pruebas |
| 30 dic | Diseño responsivo y capturas |
| 31 dic - 1 ene | Informe |
| 2 ene | Video y PDF final |
| 3 ene | Revisión y entrega |
