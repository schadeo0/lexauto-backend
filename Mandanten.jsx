import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Trash2, Edit2, Plus } from 'lucide-react';

const API = process.env.REACT_APP_BACKEND_URL;

export default function Mandanten() {
  const [mandanten, setMandanten] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchMandanten();
  }, []);

  const fetchMandanten = async () => {
    try {
      const res = await axios.get(`${API}/api/mandanten`);
      setMandanten(res.data);
    } catch (error) {
      console.error('Error fetching mandanten:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`${API}/api/mandanten/${editId}`, formData);
      } else {
        await axios.post(`${API}/api/mandanten`, formData);
      }
      setFormData({ name: '', email: '', phone: '' });
      setEditId(null);
      setOpen(false);
      fetchMandanten();
    } catch (error) {
      console.error('Error saving mandant:', error);
    }
  };

  const handleEdit = (mandant) => {
    setFormData(mandant);
    setEditId(mandant.id);
    setOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/api/mandanten/${id}`);
      fetchMandanten();
    } catch (error) {
      console.error('Error deleting mandant:', error);
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800">👥 Mandanten (CRM)</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2" /> Add Mandant
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editId ? 'Edit Mandant' : 'New Mandant'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <Input
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              <Input
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
                Save
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mandanten.map((mandant) => (
          <Card key={mandant.id} className="hover:shadow-lg transition">
            <CardHeader>
              <CardTitle>{mandant.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-2">📧 {mandant.email}</p>
              <p className="text-sm text-gray-600 mb-4">📱 {mandant.phone}</p>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleEdit(mandant)}
                  className="flex-1"
                >
                  <Edit2 className="w-4 h-4 mr-1" /> Edit
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDelete(mandant.id)}
                  className="flex-1"
                >
                  <Trash2 className="w-4 h-4 mr-1" /> Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
