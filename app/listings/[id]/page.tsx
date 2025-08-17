'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { 
  Phone, 
  Mail, 
  MessageCircle, 
  MapPin, 
  Calendar, 
  Car, 
  Gauge, 
  Fuel, 
  Settings,
  Clock,
  Shield,
  User,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';

interface Listing {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  location: string;
  phone: string;
  email?: string;
  whatsapp?: string;
  images: string[];
  createdAt: string;
  status: string;
  // Vehicle specific
  brand?: string;
  model?: string;
  year?: number;
  mileage?: number;
  fuelType?: string;
  transmission?: string;
  // Equipment specific
  rentalPeriod?: string;
  deposit?: string;
  // Service specific
  serviceType?: string;
  availability?: string;
  // User info
  user: {
    name?: string;
    email: string;
  };
}

export default function ListingDetail() {
  const params = useParams();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (params.id) {
      fetchListing(params.id as string);
    }
  }, [params.id]);

  const fetchListing = async (id: string) => {
    try {
      const response = await fetch(`/api/listings/${id}`);
      if (response.ok) {
        const data = await response.json();
        setListing(data);
      }
    } catch (error) {
      console.error('Erreur lors du chargement de l\'annonce:', error);
    } finally {
      setLoading(false);
    }
  };

  const nextImage = () => {
    if (listing && listing.images.length > 0) {
      setCurrentImageIndex((prev) => 
        prev === listing.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (listing && listing.images.length > 0) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? listing.images.length - 1 : prev - 1
      );
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'VEHICLE_SALE': return 'text-red-600 bg-red-100';
      case 'EQUIPMENT_RENTAL': return 'text-blue-600 bg-blue-100';
      case 'SERVICE': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'VEHICLE_SALE': return 'Vente de véhicules';
      case 'EQUIPMENT_RENTAL': return 'Location de matériels';
      case 'SERVICE': return 'Services';
      default: return category;
    }
  };

  const formatWhatsAppLink = (phone: string) => {
    const cleanPhone = phone.replace(/\D/g, '');
    return `https://wa.me/${cleanPhone}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Annonce non trouvée</h1>
          <p className="text-gray-600 mb-6">Cette annonce n'existe pas ou a été supprimée.</p>
          <Link href="/listings">
            <Button>Retour aux annonces</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link href="/listings" className="text-blue-600 hover:text-blue-700 flex items-center gap-2">
            <ChevronLeft className="w-4 h-4" />
            Retour aux annonces
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Images */}
            {listing.images.length > 0 && (
              <Card className="overflow-hidden">
                <div className="relative">
                  <img
                    src={listing.images[currentImageIndex]}
                    alt={listing.title}
                    className="w-full h-96 object-cover"
                  />
                  {listing.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                        {listing.images.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentImageIndex(index)}
                            className={`w-3 h-3 rounded-full ${
                              index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </Card>
            )}

            {/* Title and Basic Info */}
            <Card className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(listing.category)}`}>
                    {getCategoryName(listing.category)}
                  </span>
                  <h1 className="text-3xl font-bold text-gray-900 mt-2">{listing.title}</h1>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-blue-600">
                    {listing.price.toLocaleString()} FC
                  </p>
                  {listing.category === 'EQUIPMENT_RENTAL' && listing.rentalPeriod && (
                    <p className="text-sm text-gray-600">/ {listing.rentalPeriod}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 text-gray-600 mb-6">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {listing.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(listing.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className="prose max-w-none">
                <h3 className="text-lg font-semibold mb-2">Description</h3>
                <p className="text-gray-700 whitespace-pre-wrap">{listing.description}</p>
              </div>
            </Card>

            {/* Category Specific Details */}
            {listing.category === 'VEHICLE_SALE' && (
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Détails du véhicule</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {listing.brand && (
                    <div className="flex items-center gap-2">
                      <Car className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Marque</p>
                        <p className="font-medium">{listing.brand}</p>
                      </div>
                    </div>
                  )}
                  {listing.model && (
                    <div className="flex items-center gap-2">
                      <Car className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Modèle</p>
                        <p className="font-medium">{listing.model}</p>
                      </div>
                    </div>
                  )}
                  {listing.year && (
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Année</p>
                        <p className="font-medium">{listing.year}</p>
                      </div>
                    </div>
                  )}
                  {listing.mileage && (
                    <div className="flex items-center gap-2">
                      <Gauge className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Kilométrage</p>
                        <p className="font-medium">{listing.mileage.toLocaleString()} km</p>
                      </div>
                    </div>
                  )}
                  {listing.fuelType && (
                    <div className="flex items-center gap-2">
                      <Fuel className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Carburant</p>
                        <p className="font-medium">{listing.fuelType}</p>
                      </div>
                    </div>
                  )}
                  {listing.transmission && (
                    <div className="flex items-center gap-2">
                      <Settings className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Transmission</p>
                        <p className="font-medium">{listing.transmission}</p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            )}

            {listing.category === 'EQUIPMENT_RENTAL' && (
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Détails de location</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {listing.rentalPeriod && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Période de location</p>
                        <p className="font-medium">{listing.rentalPeriod}</p>
                      </div>
                    </div>
                  )}
                  {listing.deposit && (
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Caution</p>
                        <p className="font-medium">{listing.deposit} FC</p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            )}

            {listing.category === 'SERVICE' && (
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Détails du service</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {listing.serviceType && (
                    <div className="flex items-center gap-2">
                      <User className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Type de service</p>
                        <p className="font-medium">{listing.serviceType}</p>
                      </div>
                    </div>
                  )}
                  {listing.availability && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Disponibilité</p>
                        <p className="font-medium">{listing.availability}</p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Contacter le vendeur</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-gray-600">
                  <User className="w-4 h-4" />
                  <span>{listing.user.name || 'Utilisateur'}</span>
                </div>
                
                <div className="space-y-3">
                  <a
                    href={`tel:${listing.phone}`}
                    className="flex items-center gap-3 p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    <div>
                      <p className="font-medium">Appeler</p>
                      <p className="text-sm">{listing.phone}</p>
                    </div>
                  </a>

                  {listing.whatsapp && (
                    <a
                      href={formatWhatsAppLink(listing.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <div>
                        <p className="font-medium">WhatsApp</p>
                        <p className="text-sm">{listing.whatsapp}</p>
                      </div>
                    </a>
                  )}

                  {listing.email && (
                    <a
                      href={`mailto:${listing.email}`}
                      className="flex items-center gap-3 p-3 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-sm">{listing.email}</p>
                      </div>
                    </a>
                  )}
                </div>
              </div>
            </Card>

            {/* Safety Tips */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                Conseils de sécurité
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Rencontrez le vendeur en personne</li>
                <li>• Vérifiez l'état du produit avant achat</li>
                <li>• Ne payez jamais à l'avance sans voir le produit</li>
                <li>• Préférez les lieux publics pour les rencontres</li>
                <li>• Faites confiance à votre instinct</li>
              </ul>
            </Card>

            {/* Report */}
            <Card className="p-6">
              <Button variant="outline" className="w-full text-red-600 hover:text-red-700 hover:bg-red-50">
                Signaler cette annonce
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}