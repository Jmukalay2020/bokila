'use client';

import { useSession } from 'next-auth/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Car, Wrench, Users, Upload, X } from 'lucide-react';
import Link from 'next/link';

const categories = [
  {
    id: 'VEHICLE_SALE',
    name: 'Vente de véhicules',
    icon: Car,
    color: 'bg-red-500',
    fields: ['brand', 'model', 'year', 'mileage', 'fuelType', 'transmission']
  },
  {
    id: 'EQUIPMENT_RENTAL',
    name: 'Location de matériels',
    icon: Wrench,
    color: 'bg-blue-500',
    fields: ['rentalPeriod', 'deposit']
  },
  {
    id: 'SERVICE',
    name: 'Services',
    icon: Users,
    color: 'bg-green-500',
    fields: ['serviceType', 'availability']
  }
];

export default function CreateListing() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: 'Kolwezi',
    phone: '',
    email: '',
    whatsapp: '',
    // Vehicle specific
    brand: '',
    model: '',
    year: '',
    mileage: '',
    fuelType: '',
    transmission: '',
    // Equipment specific
    rentalPeriod: '',
    deposit: '',
    // Service specific
    serviceType: '',
    availability: ''
  });
  const [images, setImages] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      // Simulation d'upload - en production, utiliser un service comme Cloudinary
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          if (e.target?.result) {
            setImages(prev => [...prev, e.target!.result as string]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCategory) {
      alert('Veuillez sélectionner une catégorie');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/listings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          category: selectedCategory,
          price: parseFloat(formData.price),
          year: formData.year ? parseInt(formData.year) : null,
          mileage: formData.mileage ? parseInt(formData.mileage) : null,
          images
        }),
      });

      if (response.ok) {
        router.push('/dashboard');
      } else {
        const error = await response.json();
        alert(error.message || 'Erreur lors de la création de l\'annonce');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la création de l\'annonce');
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Accès non autorisé</h1>
          <p className="text-gray-600 mb-6">Vous devez être connecté pour créer une annonce.</p>
          <Link href="/auth/signin">
            <Button>Se connecter</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const selectedCategoryData = categories.find(cat => cat.id === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Créer une annonce</h1>
          <p className="text-gray-600">Partagez votre matériel, service ou véhicule avec la communauté de Kolwezi</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Category Selection */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Choisissez une catégorie</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedCategory(category.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedCategory === category.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mx-auto mb-3`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-medium text-center">{category.name}</h3>
                  </button>
                );
              })}
            </div>
          </Card>

          {selectedCategory && (
            <>
              {/* Basic Information */}
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Informations générales</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Titre de l'annonce *
                    </label>
                    <Input
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      placeholder="Ex: Toyota Corolla 2018 en excellent état"
                      required
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description *
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Décrivez votre annonce en détail..."
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prix (FC) *
                    </label>
                    <Input
                      name="price"
                      type="number"
                      value={formData.price}
                      onChange={handleInputChange}
                      placeholder="0"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Localisation
                    </label>
                    <Input
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="Kolwezi"
                    />
                  </div>
                </div>
              </Card>

              {/* Category Specific Fields */}
              {selectedCategoryData && (
                <Card className="p-6">
                  <h2 className="text-xl font-semibold mb-4">
                    Informations spécifiques - {selectedCategoryData.name}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {selectedCategory === 'VEHICLE_SALE' && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Marque</label>
                          <Input
                            name="brand"
                            value={formData.brand}
                            onChange={handleInputChange}
                            placeholder="Toyota, Honda, etc."
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Modèle</label>
                          <Input
                            name="model"
                            value={formData.model}
                            onChange={handleInputChange}
                            placeholder="Corolla, Civic, etc."
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Année</label>
                          <Input
                            name="year"
                            type="number"
                            value={formData.year}
                            onChange={handleInputChange}
                            placeholder="2020"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Kilométrage</label>
                          <Input
                            name="mileage"
                            type="number"
                            value={formData.mileage}
                            onChange={handleInputChange}
                            placeholder="50000"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Carburant</label>
                          <select
                            name="fuelType"
                            value={formData.fuelType}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Sélectionner</option>
                            <option value="ESSENCE">Essence</option>
                            <option value="DIESEL">Diesel</option>
                            <option value="HYBRID">Hybride</option>
                            <option value="ELECTRIC">Électrique</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Transmission</label>
                          <select
                            name="transmission"
                            value={formData.transmission}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Sélectionner</option>
                            <option value="MANUAL">Manuelle</option>
                            <option value="AUTOMATIC">Automatique</option>
                          </select>
                        </div>
                      </>
                    )}

                    {selectedCategory === 'EQUIPMENT_RENTAL' && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Période de location</label>
                          <Input
                            name="rentalPeriod"
                            value={formData.rentalPeriod}
                            onChange={handleInputChange}
                            placeholder="Par jour, semaine, mois..."
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Caution (FC)</label>
                          <Input
                            name="deposit"
                            value={formData.deposit}
                            onChange={handleInputChange}
                            placeholder="Montant de la caution"
                          />
                        </div>
                      </>
                    )}

                    {selectedCategory === 'SERVICE' && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Type de service</label>
                          <Input
                            name="serviceType"
                            value={formData.serviceType}
                            onChange={handleInputChange}
                            placeholder="Plomberie, électricité, etc."
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Disponibilité</label>
                          <Input
                            name="availability"
                            value={formData.availability}
                            onChange={handleInputChange}
                            placeholder="Lun-Ven 8h-17h"
                          />
                        </div>
                      </>
                    )}
                  </div>
                </Card>
              )}

              {/* Contact Information */}
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Informations de contact</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone *</label>
                    <Input
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+243 XXX XXX XXX"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="votre@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">WhatsApp</label>
                    <Input
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleInputChange}
                      placeholder="+243 XXX XXX XXX"
                    />
                  </div>
                </div>
              </Card>

              {/* Images */}
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Photos</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ajouter des photos (max 5)
                    </label>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                  </div>
                  
                  {images.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {images.map((image, index) => (
                        <div key={index} className="relative">
                          <img
                            src={image}
                            alt={`Photo ${index + 1}`}
                            className="w-full h-32 object-cover rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Card>

              {/* Submit */}
              <div className="flex gap-4">
                <Link href="/dashboard" className="flex-1">
                  <Button type="button" variant="outline" className="w-full">
                    Annuler
                  </Button>
                </Link>
                <Button type="submit" disabled={loading} className="flex-1">
                  {loading ? 'Création...' : 'Publier l\'annonce'}
                </Button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
}