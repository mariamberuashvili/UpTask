## 🚀 UpTask - Gestor de Proyectos y Tareas / Project and Task Manager (PHP MVC)

- UpTask es un gestor de proyectos y tareas sencillo, construido con una  arquitectura Modelo-Vista-Controlador (MVC) en PHP. Permite a los   usuarios crear proyectos, gestionar tareas asociadas y organizarlas por estado, utilizando la persistencia de datos con MySQL y la        sincronía -con JavaScript (APIs REST).

UpTask is a simple project and task manager built with a Model-View-Controller (MVC) architecture in PHP. It allows users to create projects, manage associated tasks, and organize them by status using MySQL for data persistence and asynchronous operations with JavaScript (REST APIs).

---

## ✨ Características Principales / Key Features

- **Arquitectura MVC/MVC Architecture**: Separación clara de lógica (Controllers, Models) y presentación (Views).
- **API RESTful / RESTful API**: Gestión de tareas mediante peticiones asíncronas (CRUD de Tareas).
- **Autenticación Completa / Full Authentication**:
  - Registro de nuevos usuarios / New user registration.
  - Confirmación de cuenta vía email (token) / Account confirmation via email (token).
  - IInicio y cierre de sesión seguro / Secure login and logout.
  - Recuperación de contraseña con token de un solo uso / Password recovery with single-use token.
- **Dashboard de Proyectos / Project Dashboard**: Los usuarios pueden crear y gestionar múltiples proyectos / Users can create and manage multiple projects.
- **Build Tools**: Uso de Gulp, SASS y NPM para compilar y minificar assets de frontend / Uses Gulp, SASS, and NPM for compiling and minifying frontend assets.


---

## 🛠️ Requisitos de Instalación / Installation Requirements

Necesitas tener instalado lo siguiente en tu entorno local (XAMPP, WAMP, MAMP o Docker):
You need the following installed on your local environment (XAMPP, WAMP, MAMP, or Docker):

- PHP 8.1+
- MySQL / MariaDB
- Composer
- Node.js y NPM


---

## ⚙️ Instalación y Configuración / Installation & Setup

1. **Clonar el Repositorio / Clone the Repository**
```bash
git clone https://github.com/mariamberuashvili/UpTask
cd UpTask

---




📦 Estructura del Proyecto / Project Structure

controllers/: Lógica de la aplicación / Application logic.

models/: Clases que interactúan con la base de datos / Database models.

views/: Plantillas PHP / PHP templates.

src/: Archivos fuente frontend (SCSS, JS, IMG) / Frontend source files.

public/: Carpeta pública (index.php, build/) / Public folder.

vendor/: Dependencias de Composer / Composer dependencies.

node_modules/: Dependencias de NPM / NPM dependencies.


🔒 Archivos Ignorados en Git / Git Ignored Files

.env
vendor/
node_modules/
public/build/
*.bak
*.tmp
.DS_Store
Thumbs.db




📧 Contacto / Contact
Email: beruashvilimariam10@gmail.com