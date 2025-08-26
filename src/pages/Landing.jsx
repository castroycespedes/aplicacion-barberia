import { Link } from 'react-router-dom';
import { Scissors, Clock, Star, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import '../App.css';

const services = [
  {
    title: 'Corte Clásico',
    description: 'Cortes tradicionales con técnicas modernas',
    icon: Scissors,
    price: '$25.000',
  },
  {
    title: 'Barba y Bigote',
    description: 'Arreglo profesional de barba y bigote',
    icon: Scissors,
    price: '$20.000',
  },
  {
    title: 'Corte + Barba',
    description: 'Servicio completo de corte y arreglo de barba',
    icon: Scissors,
    price: '$40.000',
  },
];

export const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-2">
              <Scissors className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-gray-900">Barbería Elite</h1>
            </div>
            <div className="flex space-x-4">
              <Button variant="outline" asChild>
                <Link to="/login">Iniciar Sesión</Link>
              </Button>
              <Button asChild>
                <Link to="/login">Reservar Ahora</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Tu Estilo, Nuestra
            <span className="text-primary block">Especialidad</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Experimenta el mejor servicio de barbería con profesionales expertos. 
            Cortes modernos, técnicas tradicionales y un ambiente único.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/login">Reservar Cita</Link>
            </Button>
            <Button size="lg" variant="outline">
              Ver Servicios
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Nuestros Servicios
            </h3>
            <p className="text-lg text-gray-600">
              Servicios profesionales adaptados a tu estilo personal
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-primary mb-4">
                      {service.price}
                    </div>
                    <Button className="w-full">Reservar</Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold mb-2">Horarios Flexibles</h4>
              <p className="text-gray-600">
                Abierto de lunes a sábado con horarios extendidos para tu comodidad
              </p>
            </div>
            <div>
              <Star className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold mb-2">Calidad Premium</h4>
              <p className="text-gray-600">
                Productos de alta calidad y técnicas profesionales garantizadas
              </p>
            </div>
            <div>
              <Scissors className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold mb-2">Barberos Expertos</h4>
              <p className="text-gray-600">
                Equipo de profesionales con años de experiencia y formación continua
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold mb-4">
            ¿Listo para tu nuevo look?
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Reserva tu cita ahora y experimenta el mejor servicio de barbería
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/login">Reservar Ahora</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Scissors className="h-6 w-6" />
                <h5 className="text-lg font-semibold">Barbería Elite</h5>
              </div>
              <p className="text-gray-400">
                Tu destino para el mejor servicio de barbería en la ciudad.
              </p>
            </div>
            <div>
              <h6 className="font-semibold mb-4">Contacto</h6>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>+57 300 123 4567</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>info@barberiaelite.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>Calle 123 #45-67, Bogotá</span>
                </div>
              </div>
            </div>
            <div>
              <h6 className="font-semibold mb-4">Horarios</h6>
              <div className="space-y-1 text-gray-400">
                <p>Lunes - Viernes: 9:00 AM - 8:00 PM</p>
                <p>Sábado: 8:00 AM - 6:00 PM</p>
                <p>Domingo: Cerrado</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Barbería Elite. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

