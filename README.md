# Proyecto: Micro-Blog Client (Frontend) 🖥️

Interfaz de usuario para la aplicación "Micro-Blog", construida con React y Vite. Interactúa con la [API Backend Micro-Blog](https://github.com/nicopowell/micro-blog-api). 


---

## 🚀 Stack de Tecnologías

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-000000?style=for-the-badge)
![React Bootstrap](https://img.shields.io/badge/React_Bootstrap-563D7C?style=for-the-badge&logo=react-bootstrap&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)

---

## 🛠️ Instalación y Puesta en Marcha

1.  Clonar el repositorio:
    ```bash
    git clone https://github.com/nicopowell/micro-blog-client.git
    cd micro-blog-client
    ```
2.  Instalar dependencias:
    ```bash
    npm install
    ```
3.  **Importante:** Asegúrate de que la [API Backend](https://github.com/nicopowell/micro-blog-api) esté corriendo (normalmente en `http://localhost:3001`). La URL base de la API se configura en `src/helpers/clienteAxios.js`.
4.  Correr el cliente en modo desarrollo (con recarga automática):
    ```bash
    npm run dev
    ```
    La aplicación estará disponible en `http://localhost:5173` (o el puerto que indique Vite).

---

## ✨ Funcionalidades Implementadas

* **Autenticación:**
    * Registro de nuevos usuarios.
    * Inicio de sesión (Login) con manejo de token JWT (guardado en `sessionStorage` y estado global con Zustand).
    * Cierre de sesión (Logout).
    * Navbar dinámico (muestra opciones según estado de autenticación).
* **Posts:**
    * Visualización de todos los posts en la `HomePage`, mostrando título, contenido y nombre del autor.
    * Creación de nuevos posts (`/create-post` - Ruta protegida).
    * Edición de posts propios (`/edit-post/:postId` - Ruta protegida).
    * Eliminación de posts propios (desde `HomePage`).
* **Rutas Protegidas:** Implementación de `ProtectedRoute` para rutas que requieren autenticación.
* **UI:** Interfaz básica construida con React-Bootstrap, incluyendo manejo de estados de carga (`Spinner`) y errores (`Alert`).