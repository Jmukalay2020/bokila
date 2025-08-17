'use client';

import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus, Eye, Edit, Trash2, MessageCircle, Phone, Mail } from 'lucide-react';
import Link from 'next/link';

interface Listing {
  id: string;
  title: string;
  category: string;
  price: number;
  status: string;
  createdAt: string;
  images: string[];
  _count: {
    messages: number;
  };
}

export default function Dashboard() {
  const { data: session, status } = useSession();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('listings');

  useEffect(() => {
    if (session) {
      fetchUserListings();
    }
  }, [session]);

  const fetchUserListings = async () => {
    try {
      const response = await fetch('/api/listings/user');
      if (response.ok) {
        const data = await response.json();
        setListings(data);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des annonces:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteListing = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette annonce ?')) return;

    try {
      const response = await fetch(`/api/listings/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        setListings(listings.filter(listing => listing.id !== id));
      }
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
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
          <p className="text-gray-600 mb-6">Vous devez être connecté pour accéder à cette page.</p>
          <Link href="/auth/signin">
            <Button>Se connecter</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
          <p className="text-gray-600">Bienvenue, {session.user?.name || session.user?.email}</p>
        </div>

        {/* Navigation */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('listings')}
              className={`pb-2 border-b-2 font-medium ${
                activeTab === 'listings'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Mes annonces ({listings.length})
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={`pb-2 border-b-2 font-medium ${
                activeTab === 'messages'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Messages
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`pb-2 border-b-2 font-medium ${
                activeTab === 'profile'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Profil
            </button>
          </nav>
        </div>

        {/* Content */}
        {activeTab === 'listings' && (
          <div>
            {/* Actions */}
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-xl font-semibold">Mes annonces</h2>
              <Link href="/create-listing">
                <Button className="flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Créer une annonce
                </Button>
              </Link>
            </div>

            {/* Listings Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="p-6 animate-pulse">
                    <div className="h-48 bg-gray-200 rounded mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                  </Card>
                ))}
              </div>
            ) : listings.length === 0 ? (
              <Card className="p-12 text-center">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune annonce</h3>
                <p className="text-gray-600 mb-6">Vous n'avez pas encore créé d'annonce.</p>
                <Link href="/create-listing">
                  <Button>Créer ma première annonce</Button>
                </Link>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {listings.map((listing) => (
                  <Card key={listing.id} className="overflow-hidden">
                    {listing.images.length > 0 && (
                      <img
                        src={listing.images[0]}
                        alt={listing.title}
                        className="w-full h-48 object-cover"
                      />
                    )}
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-lg truncate">{listing.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          listing.status === 'ACTIVE' 
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {listing.status === 'ACTIVE' ? 'Actif' : 'Inactif'}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{listing.category}</p>
                      <p className="text-xl font-bold text-blue-600 mb-4">
                        {listing.price.toLocaleString()} FC
                      </p>
                      
                      {/* Stats */}
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                        <span className="flex items-center gap-1">
                          <MessageCircle className="w-4 h-4" />
                          {listing._count.messages} messages
                        </span>
                        <span>
                          {new Date(listing.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <Link href={`/listings/${listing.id}`} className="flex-1">
                          <Button variant="outline" size="sm" className="w-full flex items-center justify-center gap-1">
                            <Eye className="w-4 h-4" />
                            Voir
                          </Button>
                        </Link>
                        <Link href={`/listings/${listing.id}/edit`}>
                          <Button variant="outline" size="sm" className="flex items-center gap-1">
                            <Edit className="w-4 h-4" />
                            Modifier
                          </Button>
                        </Link>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteListing(listing.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'messages' && (
          <Card className="p-8 text-center">
            <MessageCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Messagerie</h3>
            <p className="text-gray-600 mb-6">
              La messagerie interne sera bientôt disponible. En attendant, les contacts se font directement via téléphone ou email.
            </p>
          </Card>
        )}

        {activeTab === 'profile' && (
          <Card className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-6">Informations du profil</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                <p className="text-gray-900">{session.user?.name || 'Non renseigné'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <p className="text-gray-900">{session.user?.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                <p className="text-gray-900">Non renseigné</p>
              </div>
              <div className="pt-4">
                <Button variant="outline">Modifier le profil</Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}