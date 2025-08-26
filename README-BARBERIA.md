# Frontend - Sistema de Administración de Barbería

Frontend desarrollado con **React**, **Vite**, **TypeScript** y **Tailwind CSS**. Proporciona una interfaz moderna y responsive para la gestión de barberías.

## 🎨 Tecnologías Utilizadas

- **React** v18 - Biblioteca de JavaScript para UI
- **Vite** - Build tool y dev server rápido
- **TypeScript** - Tipado estático para JavaScript
- **Tailwind CSS** - Framework de CSS utility-first
- **Axios** - Cliente HTTP para API calls
- **React Router** - Enrutamiento del lado del cliente
- **Lucide React** - Iconos modernos
- **Radix UI** - Componentes accesibles

## 🏗️ Estructura del Proyecto

```
src/
├── api/                    # Configuración de Axios
│   └── axios.js           # Cliente HTTP configurado
├── auth/                   # Lógica de autenticación
│   └── useAuth.jsx        # Hook de autenticación
├── components/             # Componentes reutilizables
│   ├── common/            # Componentes comunes
│   │   ├── Alert.jsx      # Componente de alertas
│   │   └── ConfirmDialog.jsx # Diálogo de confirmación
│   └── layout/            # Componentes de layout
│       ├── Navbar.jsx     # Barra de navegación
│       └── Sidebar.jsx    # Menú lateral
├── pages/                  # Páginas principales
│   ├── Landing.jsx        # Página de inicio
│   ├── Login.jsx          # Página de login
│   ├── Dashboard.jsx      # Dashboard principal
│   ├── Barberos.jsx       # Gestión de barberos
│   ├── Clientes.jsx       # Gestión de clientes
│   └── Roles.jsx          # Gestión de roles
├── router/                 # Configuración de rutas
│   └── index.jsx          # Router principal
├── types/                  # Definiciones de tipos
│   ├── auth.js            # Tipos de autenticación
│   ├── barberos.js        # Tipos de barberos
│   └── clientes.js        # Tipos de clientes
├── utils/                  # Utilidades
│   ├── storage.js         # Manejo de localStorage
│   └── guards.jsx         # Guards de rutas
├── App.jsx                 # Componente principal
└── main.jsx               # Punto de entrada
```

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js v18+
- pnpm (recomendado) o npm

### Instalación
```bash
# Instalar dependencias
pnpm install
# o con npm: npm install

# Configurar variables de entorno
cp .env.example .env
```

### Variables de Entorno
```env
VITE_API_BASE_URL=http://localhost:3001
```

### Ejecutar la Aplicación
```bash
# Desarrollo
pnpm run dev --host
# o con npm: npm run dev -- --host

# Build para producción
pnpm run build
# o con npm: npm run build

# Preview de producción
pnpm run preview
# o con npm: npm run preview
```

## 🎯 Funcionalidades

### Autenticación
- **Login seguro** con JWT
- **Persistencia de sesión** en localStorage
- **Logout automático** al expirar token
- **Redirección** a login si no autenticado

### Dashboard
- **Resumen de estadísticas** del sistema
- **Tarjetas informativas** con métricas
- **Navegación rápida** a módulos principales
- **Información del usuario** logueado

### Gestión de Roles
- **Listar roles** existentes
- **Crear nuevos roles** del sistema
- **Editar roles** existentes
- **Eliminar roles** (con confirmación)

### Gestión de Usuarios
- **Listar usuarios** del sistema
- **Crear nuevos usuarios** con rol asignado
- **Editar información** de usuarios
- **Desactivar usuarios** cuando sea necesario

### Gestión de Barberos
- **Registrar barberos** con información completa
- **Actualizar datos** personales y profesionales
- **Asignar especialidades** a cada barbero
- **Gestionar estado** activo/inactivo

### Gestión de Clientes
- **Registrar clientes** nuevos
- **Actualizar información** de contacto
- **Mantener historial** de servicios
- **Gestionar preferencias** del cliente

## 🎨 Diseño y UX

### Responsive Design
- **Mobile-first** approach
- **Breakpoints** optimizados para todos los dispositivos
- **Menú hamburguesa** en dispositivos móviles
- **Grid adaptativo** para listados

### Componentes UI
```jsx
// Ejemplo de componente Alert
<Alert type="success" message="Operación exitosa" />
<Alert type="error" message="Error en la operación" />
<Alert type="warning" message="Advertencia importante" />
```

### Tema y Colores
```css
/* Paleta de colores principal */
:root {
  --primary: #6366f1;      /* Indigo */
  --secondary: #8b5cf6;    /* Violet */
  --success: #10b981;      /* Emerald */
  --warning: #f59e0b;      /* Amber */
  --error: #ef4444;        /* Red */
  --gray: #6b7280;         /* Gray */
}
```

## 🔐 Autenticación y Seguridad

### Manejo de Tokens
```javascript
// Configuración de Axios con interceptor
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### Guards de Rutas
```jsx
// Protección de rutas privadas
<Route 
  path="/dashboard" 
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  } 
/>
```

### Manejo de Errores
- **Interceptor global** para errores 401/403
- **Redirección automática** al login
- **Mensajes de error** user-friendly
- **Logging** de errores para debugging

## 📱 Componentes Principales

### Navbar
```jsx
// Barra de navegación superior
<Navbar>
  <Logo />
  <UserMenu />
  <LogoutButton />
</Navbar>
```

### Sidebar
```jsx
// Menú lateral con navegación
<Sidebar>
  <MenuItem icon="dashboard" to="/dashboard">Dashboard</MenuItem>
  <MenuItem icon="users" to="/barberos">Barberos</MenuItem>
  <MenuItem icon="user-check" to="/clientes">Clientes</MenuItem>
  <MenuItem icon="settings" to="/roles">Roles</MenuItem>
</Sidebar>
```

### Formularios
```jsx
// Formulario de creación/edición
<Form onSubmit={handleSubmit}>
  <Input 
    label="Nombre" 
    name="nombre" 
    required 
    validation={nameValidation}
  />
  <Select 
    label="Rol" 
    name="rol" 
    options={roles}
    required
  />
  <Button type="submit" loading={isLoading}>
    Guardar
  </Button>
</Form>
```

### Tablas
```jsx
// Tabla de datos con acciones
<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Nombre</TableHead>
      <TableHead>Email</TableHead>
      <TableHead>Rol</TableHead>
      <TableHead>Acciones</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {data.map(item => (
      <TableRow key={item.id}>
        <TableCell>{item.nombre}</TableCell>
        <TableCell>{item.email}</TableCell>
        <TableCell>{item.rol}</TableCell>
        <TableCell>
          <ActionButtons 
            onEdit={() => handleEdit(item)}
            onDelete={() => handleDelete(item)}
          />
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>
```

## 🔄 Estados de la Aplicación

### Estados de Carga
```jsx
// Manejo de estados de loading
const [loading, setLoading] = useState(false);
const [data, setData] = useState([]);
const [error, setError] = useState(null);

// Componente de loading
{loading && <LoadingSpinner />}
{error && <ErrorMessage message={error} />}
{data.length === 0 && !loading && <EmptyState />}
```

### Estados de Formularios
```jsx
// Validación en tiempo real
const [formData, setFormData] = useState({});
const [errors, setErrors] = useState({});
const [isValid, setIsValid] = useState(false);

// Validación
const validateForm = (data) => {
  const newErrors = {};
  if (!data.nombre) newErrors.nombre = 'Nombre es requerido';
  if (!data.email) newErrors.email = 'Email es requerido';
  return newErrors;
};
```

## 🧪 Testing

### Configuración de Tests
```bash
# Ejecutar tests
pnpm run test
# o con npm: npm run test

# Tests con coverage
pnpm run test:coverage
# o con npm: npm run test:coverage
```

### Estructura de Tests
```
src/
├── __tests__/             # Tests unitarios
├── components/
│   └── __tests__/         # Tests de componentes
└── utils/
    └── __tests__/         # Tests de utilidades
```

## 🚀 Despliegue

### Build de Producción
```bash
# Compilar para producción
pnpm run build

# Los archivos se generan en dist/
ls dist/
```

### Configuración de Servidor
```nginx
# Configuración Nginx para SPA
server {
    listen 80;
    server_name tu-dominio.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Variables de Entorno de Producción
```env
VITE_API_BASE_URL=https://api.tu-dominio.com
VITE_APP_NAME=Sistema de Barbería
VITE_APP_VERSION=1.0.0
```

## 🔧 Desarrollo

### Scripts Disponibles
```bash
pnpm run dev           # Servidor de desarrollo
pnpm run build         # Build de producción
pnpm run preview       # Preview del build
pnpm run lint          # Linter ESLint
pnpm run lint:fix      # Fix automático de lint
pnpm run type-check    # Verificación de tipos TS
```

### Configuración de Desarrollo
```javascript
// vite.config.js
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
});
```

## 📚 Guías de Estilo

### Convenciones de Código
- **Componentes**: PascalCase (`UserCard.jsx`)
- **Hooks**: camelCase con prefijo `use` (`useAuth.js`)
- **Utilidades**: camelCase (`formatDate.js`)
- **Constantes**: UPPER_SNAKE_CASE (`API_ENDPOINTS`)

### Estructura de Componentes
```jsx
// Estructura recomendada
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const ComponentName = ({ prop1, prop2 }) => {
  // Estados
  const [state, setState] = useState(initialValue);
  
  // Efectos
  useEffect(() => {
    // Lógica del efecto
  }, [dependencies]);
  
  // Handlers
  const handleAction = () => {
    // Lógica del handler
  };
  
  // Render
  return (
    <div className="component-container">
      {/* JSX */}
    </div>
  );
};

ComponentName.propTypes = {
  prop1: PropTypes.string.required,
  prop2: PropTypes.number
};

export default ComponentName;
```

## 🐛 Troubleshooting

### Problemas Comunes

#### Error de CORS
```javascript
// Verificar configuración de proxy en vite.config.js
// Verificar VITE_API_BASE_URL en .env
```

#### Error de Autenticación
```javascript
// Limpiar localStorage
localStorage.clear();

// Verificar token en DevTools
console.log(localStorage.getItem('token'));
```

#### Error de Build
```bash
# Limpiar cache
rm -rf node_modules/.vite
pnpm install

# Verificar tipos TypeScript
pnpm run type-check
```

---

**Desarrollado con React y ❤️**

