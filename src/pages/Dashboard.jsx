import { useState } from 'react';
import { Users, UserCheck, DollarSign, Calendar } from 'lucide-react';
import { useAuth } from '../auth/useAuth.jsx';
import { Navbar } from '../components/layout/Navbar';
import { Sidebar } from '../components/layout/Sidebar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import '../App.css';

const statsCards = [
  {
    title: 'Ventas del Día',
    value: '$450.000',
    description: '+12% desde ayer',
    icon: DollarSign,
    color: 'text-green-600',
  },
  {
    title: 'Servicios del Día',
    value: '18',
    description: '8 completados, 10 pendientes',
    icon: Calendar,
    color: 'text-blue-600',
  },
  {
    title: 'Clientes Activos',
    value: '245',
    description: '+5 nuevos esta semana',
    icon: Users,
    color: 'text-purple-600',
  },
  {
    title: 'Barberos Disponibles',
    value: '4/5',
    description: '1 en descanso',
    icon: UserCheck,
    color: 'text-orange-600',
  },
];

export const Dashboard = () => {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onMenuToggle={toggleSidebar} />
      
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />
        
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-2">
                Bienvenido de vuelta, {user?.usuario}
              </p>
            </div>

            {/* User Info Card */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Información del Usuario</CardTitle>
                <CardDescription>
                  Detalles de tu cuenta actual
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Usuario</p>
                    <p className="text-lg font-semibold">{user?.usuario}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Email</p>
                    <p className="text-lg font-semibold">{user?.correo}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Rol</p>
                    <p className="text-lg font-semibold capitalize">{user?.rol}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {statsCards.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card key={index}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">
                        {stat.title}
                      </CardTitle>
                      <Icon className={`h-4 w-4 ${stat.color}`} />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <p className="text-xs text-muted-foreground">
                        {stat.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Recent Activity */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Actividad Reciente</CardTitle>
                  <CardDescription>
                    Últimas acciones en el sistema
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Nuevo cliente registrado</p>
                        <p className="text-xs text-gray-500">Hace 2 horas</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Servicio completado</p>
                        <p className="text-xs text-gray-500">Hace 3 horas</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Cita programada</p>
                        <p className="text-xs text-gray-500">Hace 5 horas</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Próximas Citas</CardTitle>
                  <CardDescription>
                    Servicios programados para hoy
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Juan Pérez</p>
                        <p className="text-xs text-gray-500">Corte + Barba</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">2:00 PM</p>
                        <p className="text-xs text-gray-500">Carlos M.</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">María García</p>
                        <p className="text-xs text-gray-500">Corte Clásico</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">3:30 PM</p>
                        <p className="text-xs text-gray-500">Luis R.</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Pedro López</p>
                        <p className="text-xs text-gray-500">Arreglo Barba</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">4:00 PM</p>
                        <p className="text-xs text-gray-500">Ana S.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

