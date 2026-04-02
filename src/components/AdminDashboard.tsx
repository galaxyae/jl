import { useState, useEffect } from 'react';
import { Plus, CreditCard as Edit, Trash2, X, LogOut, Mail, Eye, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Shipment, TrackingEvent, ContactMessage } from '../types/database';

interface AdminDashboardProps {
  onLogout: () => void;
}

type EditingShipment = Shipment | null;
type EditingEvent = TrackingEvent | null;

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'shipments' | 'contacts'>('shipments');
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [selectedContact, setSelectedContact] = useState<ContactMessage | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingShipment, setEditingShipment] = useState<EditingShipment>(null);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);
  const [trackingEvents, setTrackingEvents] = useState<TrackingEvent[]>([]);
  const [showEventsModal, setShowEventsModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EditingEvent>(null);
  const [eventFormData, setEventFormData] = useState({
    location: '',
    status: 'pending',
    description: '',
    event_time: '',
  });

  const [formData, setFormData] = useState({
    consignment_number: '',
    sender_name: '',
    sender_address: '',
    receiver_name: '',
    receiver_address: '',
    package_description: '',
    weight: '0',
    status: 'pending',
    estimated_delivery: '',
  });

  useEffect(() => {
    if (activeTab === 'shipments') {
      loadShipments();
    } else {
      loadContactMessages();
    }
  }, [activeTab]);

  const loadShipments = async () => {
    try {
      setIsLoading(true);
      const { data, error: err } = await supabase
        .from('shipments')
        .select('*')
        .order('created_at', { ascending: false });

      if (err) throw err;
      setShipments(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load shipments');
    } finally {
      setIsLoading(false);
    }
  };

  const loadContactMessages = async () => {
    try {
      setIsLoading(true);
      const { data, error: err } = await supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });

      if (err) throw err;
      setContactMessages(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load contact messages');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateMessageStatus = async (messageId: string, newStatus: string) => {
    try {
      const { error: err } = await supabase
        .from('contact_messages')
        .update({ status: newStatus })
        .eq('id', messageId);

      if (err) throw err;
      setSuccessMessage('Message status updated successfully');
      await loadContactMessages();
      if (selectedContact?.id === messageId) {
        setSelectedContact(prev => prev ? { ...prev, status: newStatus } : null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update message status');
    }
  };

  const handleViewContact = (message: ContactMessage) => {
    setSelectedContact(message);
    if (message.status === 'new') {
      handleUpdateMessageStatus(message.id, 'read');
    }
  };

  const handleResetForm = () => {
    setFormData({
      consignment_number: '',
      sender_name: '',
      sender_address: '',
      receiver_name: '',
      receiver_address: '',
      package_description: '',
      weight: '0',
      status: 'pending',
      estimated_delivery: '',
    });
    setEditingShipment(null);
    setShowForm(false);
  };

  const handleEditShipment = (shipment: Shipment) => {
    setFormData({
      consignment_number: shipment.consignment_number,
      sender_name: shipment.sender_name,
      sender_address: shipment.sender_address,
      receiver_name: shipment.receiver_name,
      receiver_address: shipment.receiver_address,
      package_description: shipment.package_description,
      weight: String(shipment.weight),
      status: shipment.status,
      estimated_delivery: shipment.estimated_delivery?.split('T')[0] || '',
    });
    setEditingShipment(shipment);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    try {
      const shipmentData = {
        consignment_number: formData.consignment_number,
        sender_name: formData.sender_name,
        sender_address: formData.sender_address,
        receiver_name: formData.receiver_name,
        receiver_address: formData.receiver_address,
        package_description: formData.package_description,
        weight: parseFloat(formData.weight),
        status: formData.status,
        estimated_delivery: formData.estimated_delivery
          ? new Date(formData.estimated_delivery).toISOString()
          : null,
      };

      if (editingShipment) {
        const { error: err } = await supabase
          .from('shipments')
          .update(shipmentData)
          .eq('id', editingShipment.id);

        if (err) throw err;
        setSuccessMessage('Shipment updated successfully');
      } else {
        const { error: err } = await supabase
          .from('shipments')
          .insert([shipmentData]);

        if (err) throw err;
        setSuccessMessage('Shipment created successfully');
      }

      await loadShipments();
      handleResetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save shipment');
    }
  };

  const handleDeleteShipment = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this shipment?')) return;

    try {
      const { error: err } = await supabase
        .from('shipments')
        .delete()
        .eq('id', id);

      if (err) throw err;
      setSuccessMessage('Shipment deleted successfully');
      await loadShipments();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete shipment');
    }
  };

  const loadTrackingEvents = async (shipmentId: string) => {
    try {
      const { data, error: err } = await supabase
        .from('tracking_events')
        .select('*')
        .eq('shipment_id', shipmentId)
        .order('event_time', { ascending: false });

      if (err) throw err;
      setTrackingEvents(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tracking events');
    }
  };

  const handleOpenEventsModal = async (shipment: Shipment) => {
    setSelectedShipment(shipment);
    await loadTrackingEvents(shipment.id);
    setShowEventsModal(true);
    setEditingEvent(null);
    setEventFormData({
      location: '',
      status: 'pending',
      description: '',
      event_time: '',
    });
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    setEditingEvent(null);
    setEventFormData({
      location: '',
      status: 'pending',
      description: '',
      event_time: '',
    });
  };

  const handleEditEvent = (event: TrackingEvent) => {
    setEditingEvent(event);
    setEventFormData({
      location: event.location,
      status: event.status,
      description: event.description,
      event_time: event.event_time.split('T').slice(0, 2).join('T') || '',
    });
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedShipment) return;

    setError('');
    setSuccessMessage('');

    try {
      const eventData = {
        shipment_id: selectedShipment.id,
        location: eventFormData.location,
        status: eventFormData.status,
        description: eventFormData.description,
        event_time: eventFormData.event_time
          ? new Date(eventFormData.event_time).toISOString()
          : new Date().toISOString(),
      };

      if (editingEvent) {
        const { error: err } = await supabase
          .from('tracking_events')
          .update(eventData)
          .eq('id', editingEvent.id);

        if (err) throw err;
        setSuccessMessage('Event updated successfully');
      } else {
        const { error: err } = await supabase
          .from('tracking_events')
          .insert([eventData]);

        if (err) throw err;
        setSuccessMessage('Event created successfully');
      }

      await loadTrackingEvents(selectedShipment.id);
      setEditingEvent(null);
      setEventFormData({
        location: '',
        status: 'pending',
        description: '',
        event_time: '',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save event');
    }
  };

  const handleDeleteEvent = async (eventId: string) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;
    if (!selectedShipment) return;

    try {
      const { error: err } = await supabase
        .from('tracking_events')
        .delete()
        .eq('id', eventId);

      if (err) throw err;
      setSuccessMessage('Event deleted successfully');
      await loadTrackingEvents(selectedShipment.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete event');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Staff Dashboard</h2>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>

        <div className="mb-6 flex gap-2 border-b border-gray-300">
          <button
            onClick={() => setActiveTab('shipments')}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === 'shipments'
                ? 'text-brand-slate-700 border-b-2 border-brand-slate-700'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Shipments
          </button>
          <button
            onClick={() => setActiveTab('contacts')}
            className={`px-6 py-3 font-semibold transition flex items-center gap-2 ${
              activeTab === 'contacts'
                ? 'text-brand-slate-700 border-b-2 border-brand-slate-700'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Mail className="w-5 h-5" />
            Contact Messages
            {contactMessages.filter(m => m.status === 'new').length > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                {contactMessages.filter(m => m.status === 'new').length}
              </span>
            )}
          </button>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {successMessage && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
            {successMessage}
          </div>
        )}

        {activeTab === 'shipments' ? (
          <>
            <div className="mb-6">
              <button
                onClick={() => setShowForm(!showForm)}
                className="flex items-center gap-2 bg-brand-slate-700 hover:bg-brand-slate-800 text-white font-semibold py-2 px-4 rounded-lg transition"
              >
                <Plus className="w-5 h-5" />
                New Shipment
              </button>
            </div>

        {showForm && (
          <div className="mb-8 bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-gray-900">
                {editingShipment ? 'Edit Shipment' : 'Create New Shipment'}
              </h3>
              <button
                onClick={handleResetForm}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Consignment Number
                  </label>
                  <input
                    type="text"
                    value={formData.consignment_number}
                    onChange={(e) =>
                      setFormData({ ...formData, consignment_number: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-slate-500 outline-none"
                    required
                    disabled={!!editingShipment}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-slate-500 outline-none"
                    step="0.1"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sender Name
                  </label>
                  <input
                    type="text"
                    value={formData.sender_name}
                    onChange={(e) => setFormData({ ...formData, sender_name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-slate-500 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Receiver Name
                  </label>
                  <input
                    type="text"
                    value={formData.receiver_name}
                    onChange={(e) =>
                      setFormData({ ...formData, receiver_name: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-slate-500 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sender Address
                  </label>
                  <input
                    type="text"
                    value={formData.sender_address}
                    onChange={(e) =>
                      setFormData({ ...formData, sender_address: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-slate-500 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Receiver Address
                  </label>
                  <input
                    type="text"
                    value={formData.receiver_address}
                    onChange={(e) =>
                      setFormData({ ...formData, receiver_address: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-slate-500 outline-none"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Package Description
                  </label>
                  <textarea
                    value={formData.package_description}
                    onChange={(e) =>
                      setFormData({ ...formData, package_description: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-slate-500 outline-none"
                    rows={3}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-slate-500 outline-none"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="in-transit">In Transit</option>
                    <option value="out-for-delivery">Out for Delivery</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estimated Delivery Date
                  </label>
                  <input
                    type="date"
                    value={formData.estimated_delivery}
                    onChange={(e) =>
                      setFormData({ ...formData, estimated_delivery: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-slate-500 outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition"
                >
                  {editingShipment ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="bg-gray-400 hover:bg-gray-500 text-white font-semibold py-2 px-6 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-brand-slate-700"></div>
            <p className="mt-4 text-gray-600">Loading shipments...</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Consignment
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      From
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      To
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Weight
                    </th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {shipments.map((shipment) => (
                    <tr key={shipment.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {shipment.consignment_number}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {shipment.sender_name}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {shipment.receiver_name}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            shipment.status === 'delivered'
                              ? 'bg-green-100 text-green-800'
                              : shipment.status === 'in-transit'
                              ? 'bg-brand-teal-100 text-brand-teal-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {shipment.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {shipment.weight} kg
                      </td>
                      <td className="px-6 py-4 text-right text-sm space-x-2">
                        <button
                          onClick={() => handleEditShipment(shipment)}
                          className="text-brand-slate-700 hover:text-blue-700 font-medium inline-flex items-center gap-1"
                        >
                          <Edit className="w-4 h-4" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleOpenEventsModal(shipment)}
                          className="text-green-600 hover:text-green-700 font-medium inline-flex items-center gap-1"
                        >
                          <Plus className="w-4 h-4" />
                          Events
                        </button>
                        <button
                          onClick={() => handleDeleteShipment(shipment.id)}
                          className="text-red-600 hover:text-red-700 font-medium inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {shipments.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600">No shipments yet. Create one to get started!</p>
              </div>
            )}
          </div>
        )}
          </>
        ) : (
          <div className="space-y-6">
            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-brand-slate-700"></div>
                <p className="mt-4 text-gray-600">Loading contact messages...</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                          Name
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                          Subject
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                          Status
                        </th>
                        <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {contactMessages.map((message) => (
                        <tr
                          key={message.id}
                          className={`hover:bg-gray-50 ${message.status === 'new' ? 'bg-brand-cyan-50' : ''}`}
                        >
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {new Date(message.created_at).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">
                            {message.name}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {message.email}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {message.subject}
                          </td>
                          <td className="px-6 py-4 text-sm">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                message.status === 'resolved'
                                  ? 'bg-green-100 text-green-800'
                                  : message.status === 'read'
                                  ? 'bg-brand-teal-100 text-brand-teal-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}
                            >
                              {message.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right text-sm space-x-2">
                            <button
                              onClick={() => handleViewContact(message)}
                              className="text-brand-slate-700 hover:text-blue-700 font-medium inline-flex items-center gap-1"
                            >
                              <Eye className="w-4 h-4" />
                              View
                            </button>
                            {message.status !== 'resolved' && (
                              <button
                                onClick={() => handleUpdateMessageStatus(message.id, 'resolved')}
                                className="text-green-600 hover:text-green-700 font-medium inline-flex items-center gap-1"
                              >
                                <CheckCircle className="w-4 h-4" />
                                Resolve
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {contactMessages.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-gray-600">No contact messages yet.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {showEventsModal && selectedShipment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white">
              <h3 className="text-2xl font-bold text-gray-900">
                Tracking Events - {selectedShipment.consignment_number}
              </h3>
              <button
                onClick={() => setShowEventsModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                  {error}
                </div>
              )}

              {successMessage && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
                  {successMessage}
                </div>
              )}

              <form onSubmit={handleSaveEvent} className="space-y-4 bg-gray-50 p-4 rounded-lg">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      value={eventFormData.location}
                      onChange={(e) =>
                        setEventFormData({ ...eventFormData, location: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-slate-500 outline-none"
                      placeholder="e.g., New York, NY"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <select
                      value={eventFormData.status}
                      onChange={(e) =>
                        setEventFormData({ ...eventFormData, status: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-slate-500 outline-none"
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="in-transit">In Transit</option>
                      <option value="out-for-delivery">Out for Delivery</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Event Date & Time
                    </label>
                    <input
                      type="datetime-local"
                      value={eventFormData.event_time}
                      onChange={(e) =>
                        setEventFormData({ ...eventFormData, event_time: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-slate-500 outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      value={eventFormData.description}
                      onChange={(e) =>
                        setEventFormData({ ...eventFormData, description: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-slate-500 outline-none"
                      rows={2}
                      placeholder="e.g., Package picked up from warehouse"
                      required
                    />
                  </div>
                </div>

                <div className="flex gap-2 justify-end">
                  <button
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition"
                  >
                    {editingEvent ? 'Update Event' : 'Add Event'}
                  </button>
                  {editingEvent && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingEvent(null);
                        setEventFormData({
                          location: '',
                          status: 'pending',
                          description: '',
                          event_time: '',
                        });
                      }}
                      className="bg-gray-400 hover:bg-gray-500 text-white font-semibold py-2 px-6 rounded-lg transition"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900">Events</h4>
                {trackingEvents.length === 0 ? (
                  <p className="text-gray-600 text-center py-4">No events yet</p>
                ) : (
                  <div className="space-y-2">
                    {trackingEvents.map((event) => (
                      <div key={event.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-gray-900">{event.location}</span>
                              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                event.status === 'delivered'
                                  ? 'bg-green-100 text-green-800'
                                  : event.status === 'in-transit'
                                  ? 'bg-brand-teal-100 text-brand-teal-800'
                                  : 'bg-gray-100 text-gray-800'
                              }`}>
                                {event.status}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">{event.description}</p>
                            <p className="text-xs text-gray-500">
                              {new Date(event.event_time).toLocaleString()}
                            </p>
                          </div>
                          <div className="flex gap-2 ml-4">
                            <button
                              onClick={() => handleEditEvent(event)}
                              className="text-brand-slate-700 hover:text-blue-700 font-medium inline-flex items-center gap-1"
                            >
                              <Edit className="w-4 h-4" />
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteEvent(event.id)}
                              className="text-red-600 hover:text-red-700 font-medium inline-flex items-center gap-1"
                            >
                              <Trash2 className="w-4 h-4" />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedContact && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white">
              <h3 className="text-2xl font-bold text-gray-900">Contact Message Details</h3>
              <button
                onClick={() => setSelectedContact(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <p className="text-gray-900 font-semibold">{selectedContact.name}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <a href={`mailto:${selectedContact.email}`} className="text-brand-slate-700 hover:underline">
                    {selectedContact.email}
                  </a>
                </div>

                {selectedContact.phone && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <a href={`tel:${selectedContact.phone}`} className="text-brand-slate-700 hover:underline">
                      {selectedContact.phone}
                    </a>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      selectedContact.status === 'resolved'
                        ? 'bg-green-100 text-green-800'
                        : selectedContact.status === 'read'
                        ? 'bg-brand-teal-100 text-brand-teal-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {selectedContact.status}
                  </span>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date Submitted</label>
                  <p className="text-gray-900">
                    {new Date(selectedContact.created_at).toLocaleString()}
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <p className="text-gray-900 font-semibold">{selectedContact.subject}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <p className="text-gray-900 whitespace-pre-wrap">{selectedContact.message}</p>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-200">
                {selectedContact.status !== 'resolved' && (
                  <button
                    onClick={() => handleUpdateMessageStatus(selectedContact.id, 'resolved')}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Mark as Resolved
                  </button>
                )}
                <a
                  href={`mailto:${selectedContact.email}?subject=Re: ${selectedContact.subject}`}
                  className="flex items-center gap-2 bg-brand-slate-700 hover:bg-brand-slate-800 text-white font-semibold py-2 px-4 rounded-lg transition"
                >
                  <Mail className="w-5 h-5" />
                  Reply via Email
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
