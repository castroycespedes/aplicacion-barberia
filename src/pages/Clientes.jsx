import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Sidebar } from '../components/layout/Sidebar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Alert } from '../components/common/Alert';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { TIPOS_IDENTIFICACION } from '../types/clientes.jsx';
import api from '../api/axios.jsx';
import '../App.css';

export const Clientes = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Modal states
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  // Form states
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    tipo_identificacion: '',
    numero_identificacion: '',
    telefono: '',
    correo: '',
  });
  const [selectedCliente, setSelectedCliente] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    fetchClientes();
  }, []);

  const fetchClientes = async () => {
    try {
      setLoading(true);
      const response = await api.get('/clientes');
      setClientes(response.data);
    } catch (err) {
      setError('Error al cargar clientes');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      apellido: '',
      tipo_identificacion: '',
      numero_identificacion: '',
      telefono: '',
      correo: '',
    });
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSelectChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setError('');

    try {
      const response = await api.post('/clientes', formData);
      setClientes([...clientes, response.data]);
      setSuccess(`Cliente creado exitosamente. Contraseña temporal: ${response.data.password_temporal}`);
      setIsCreateModalOpen(false);
      resetForm();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear cliente');
    } finally {
      setFormLoading(false);
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setError('');

    try {
      const response = await api.patch(`/clientes/${selectedCliente.id_cliente}`, formData);
      setClientes(clientes.map(c => 
        c.id_cliente === selectedCliente.id_cliente ? response.data : c
      ));
      setSuccess('Cliente actualizado exitosamente');
      setIsEditModalOpen(false);
      resetForm();
      setSelectedCliente(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al actualizar cliente');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    setFormLoading(true);
    setError('');

    try {
      await api.delete(`/clientes/${selectedCliente.id_cliente}`);
      setClientes(clientes.filter(c => c.id_cliente !== selectedCliente.id_cliente));
      setSuccess('Cliente eliminado exitosamente');
      setIsDeleteModalOpen(false);
      setSelectedCliente(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al eliminar cliente');
    } finally {
      setFormLoading(false);
    }
  };

  const openEditModal = (cliente) => {
    setSelectedCliente(cliente);
    setFormData({
      nombre: cliente.nombre,
      apellido: cliente.apellido,
      tipo_identificacion: cliente.tipo_identificacion,
      numero_identificacion: cliente.numero_identificacion,
      telefono: cliente.telefono,
      correo: cliente.correo,
    });
    setIsEditModalOpen(true);
  };

  const openViewModal = (cliente) => {
    setSelectedCliente(cliente);
    setIsViewModalOpen(true);
  };

  const openDeleteModal = (cliente) => {
    setSelectedCliente(cliente);
    setIsDeleteModalOpen(true);
  };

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
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Clientes</h1>
                <p className="text-gray-600 mt-2">Gestión de clientes del sistema</p>
              </div>
              <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Nuevo Cliente
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px]">
                  <DialogHeader>
                    <DialogTitle>Crear Nuevo Cliente</DialogTitle>
                    <DialogDescription>
                      Completa la información para crear un nuevo cliente
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleCreate}>
                    <div className="grid grid-cols-2 gap-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="nombre">Nombre</Label>
                        <Input
                          id="nombre"
                          name="nombre"
                          value={formData.nombre}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="apellido">Apellido</Label>
                        <Input
                          id="apellido"
                          name="apellido"
                          value={formData.apellido}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="tipo_identificacion">Tipo de Identificación</Label>
                        <Select
                          value={formData.tipo_identificacion}
                          onValueChange={(value) => handleSelectChange('tipo_identificacion', value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Seleccionar tipo" />
                          </SelectTrigger>
                          <SelectContent>
                            {TIPOS_IDENTIFICACION.map((tipo) => (
                              <SelectItem key={tipo.value} value={tipo.value}>
                                {tipo.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="numero_identificacion">Número de Identificación</Label>
                        <Input
                          id="numero_identificacion"
                          name="numero_identificacion"
                          value={formData.numero_identificacion}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="telefono">Teléfono</Label>
                        <Input
                          id="telefono"
                          name="telefono"
                          value={formData.telefono}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="correo">Correo Electrónico</Label>
                        <Input
                          id="correo"
                          name="correo"
                          type="email"
                          value={formData.correo}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setIsCreateModalOpen(false);
                          resetForm();
                        }}
                      >
                        Cancelar
                      </Button>
                      <Button type="submit" disabled={formLoading}>
                        {formLoading ? 'Creando...' : 'Crear Cliente'}
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {/* Alerts */}
            {error && (
              <Alert
                variant="error"
                message={error}
                onClose={() => setError('')}
                className="mb-6"
              />
            )}
            {success && (
              <Alert
                variant="success"
                message={success}
                onClose={() => setSuccess('')}
                className="mb-6"
              />
            )}

            {/* Clientes List */}
            <Card>
              <CardHeader>
                <CardTitle>Lista de Clientes</CardTitle>
                <CardDescription>
                  {clientes.length} cliente{clientes.length !== 1 ? 's' : ''} registrado{clientes.length !== 1 ? 's' : ''}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  </div>
                ) : clientes.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No hay clientes registrados</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4">Nombre</th>
                          <th className="text-left py-3 px-4">Identificación</th>
                          <th className="text-left py-3 px-4">Teléfono</th>
                          <th className="text-left py-3 px-4">Correo</th>
                          <th className="text-left py-3 px-4">Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {clientes.map((cliente) => (
                          <tr key={cliente.id_cliente} className="border-b hover:bg-gray-50">
                            <td className="py-3 px-4">
                              <div>
                                <p className="font-medium">{cliente.nombre} {cliente.apellido}</p>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              {cliente.tipo_identificacion} {cliente.numero_identificacion}
                            </td>
                            <td className="py-3 px-4">{cliente.telefono}</td>
                            <td className="py-3 px-4">{cliente.correo}</td>
                            <td className="py-3 px-4">
                              <div className="flex space-x-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => openViewModal(cliente)}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => openEditModal(cliente)}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => openDeleteModal(cliente)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>

      {/* Edit Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Editar Cliente</DialogTitle>
            <DialogDescription>
              Modifica la información del cliente
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEdit}>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-nombre">Nombre</Label>
                <Input
                  id="edit-nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-apellido">Apellido</Label>
                <Input
                  id="edit-apellido"
                  name="apellido"
                  value={formData.apellido}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-tipo_identificacion">Tipo de Identificación</Label>
                <Select
                  value={formData.tipo_identificacion}
                  onValueChange={(value) => handleSelectChange('tipo_identificacion', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    {TIPOS_IDENTIFICACION.map((tipo) => (
                      <SelectItem key={tipo.value} value={tipo.value}>
                        {tipo.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-numero_identificacion">Número de Identificación</Label>
                <Input
                  id="edit-numero_identificacion"
                  name="numero_identificacion"
                  value={formData.numero_identificacion}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-telefono">Teléfono</Label>
                <Input
                  id="edit-telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-correo">Correo Electrónico</Label>
                <Input
                  id="edit-correo"
                  name="correo"
                  type="email"
                  value={formData.correo}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsEditModalOpen(false);
                  resetForm();
                  setSelectedCliente(null);
                }}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={formLoading}>
                {formLoading ? 'Actualizando...' : 'Actualizar'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Detalles del Cliente</DialogTitle>
          </DialogHeader>
          {selectedCliente && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500">Nombre</Label>
                  <p className="text-sm">{selectedCliente.nombre} {selectedCliente.apellido}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Identificación</Label>
                  <p className="text-sm">{selectedCliente.tipo_identificacion} {selectedCliente.numero_identificacion}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Teléfono</Label>
                  <p className="text-sm">{selectedCliente.telefono}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Correo</Label>
                  <p className="text-sm">{selectedCliente.correo}</p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setIsViewModalOpen(false)}>Cerrar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
        title="¿Eliminar cliente?"
        description={`¿Estás seguro de que deseas eliminar a ${selectedCliente?.nombre} ${selectedCliente?.apellido}? Esta acción no se puede deshacer.`}
        onConfirm={handleDelete}
        loading={formLoading}
      />
    </div>
  );
};

