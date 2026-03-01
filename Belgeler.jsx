import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Upload, FileText, Trash2 } from 'lucide-react';

const API = process.env.REACT_APP_BACKEND_URL;

export default function Belgeler() {
  const [belgeler, setBelgeler] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [aktenId, setAktenId] = useState('');
  const [file, setFile] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchBelgeler();
  }, []);

  const fetchBelgeler = async () => {
    try {
      const res = await axios.get(`${API}/api/belgeler`);
      setBelgeler(res.data);
    } catch (error) {
      console.error('Error fetching documents:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !aktenId) {
      alert('Please select file and akten');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('akten_id', aktenId);

    try {
      await axios.post(`${API}/api/belgeler/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setFile(null);
      setAktenId('');
      setOpen(false);
      fetchBelgeler();
    } catch (error) {
      console.error('Error uploading document:', error);
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/api/belgeler/${id}`);
      fetchBelgeler();
    } catch (error) {
      console.error('Error deleting document:', error);
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800">📄 Belgeler (Documents)</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700">
              <Upload className="mr-2" /> Upload Document
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload Document + AI Analysis</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleUpload} className="space-y-4">
              <input
                type="number"
                placeholder="Akten ID"
                value={aktenId}
                onChange={(e) => setAktenId(e.target.value)}
                className="w-full p-2 border rounded"
              />
              <input
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
                className="w-full p-2 border rounded"
              />
              <Button 
                type="submit" 
                disabled={uploading}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                {uploading ? 'Uploading...' : 'Upload & Analyze'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {belgeler.map((doc) => (
          <Card key={doc.id} className="hover:shadow-lg transition">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <FileText className="w-6 h-6 text-blue-600" />
                  <div>
                    <CardTitle className="text-lg">{doc.filename}</CardTitle>
                    <p className="text-sm text-gray-500">Akten ID: {doc.akten_id}</p>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">🤖 AI Analysis:</h4>
                  <p className="text-gray-600 bg-gray-50 p-3 rounded">{doc.ai_analysis}</p>
                </div>
                {doc.extracted_deadlines && (
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2">⏰ Deadlines:</h4>
                    <p className="text-gray-600 bg-yellow-50 p-3 rounded">{doc.extracted_deadlines}</p>
                  </div>
                )}
                <div className="text-sm text-gray-500">
                  📅 {new Date(doc.created_at).toLocaleDateString()}
                </div>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDelete(doc.id)}
                  className="w-full"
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
