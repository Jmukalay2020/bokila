'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { Menu, X, User, Plus, Search } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { data: session } = useSession()

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Bokila</span>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/listings" className="text-gray-700 hover:text-blue-600 transition-colors">
              Parcourir
            </Link>
            <Link href="/listings?category=VEHICLE_SALE" className="text-gray-700 hover:text-blue-600 transition-colors">
              Véhicules
            </Link>
            <Link href="/listings?category=EQUIPMENT_RENTAL" className="text-gray-700 hover:text-blue-600 transition-colors">
              Matériels
            </Link>
            <Link href="/listings?category=SERVICES" className="text-gray-700 hover:text-blue-600 transition-colors">
              Services
            </Link>
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {session ? (
              <>
                <Link href="/dashboard">
                  <Button variant="ghost" size="sm">
                    <User className="w-4 h-4 mr-2" />
                    Tableau de bord
                  </Button>
                </Link>
                <Link href="/listings/create">
                  <Button size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Publier
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={() => signOut()}>
                  Déconnexion
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth/signin">
                  <Button variant="ghost" size="sm">
                    Connexion
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button size="sm">
                    Inscription
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Menu Mobile */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Menu Mobile */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <Link href="/listings" className="text-gray-700 hover:text-blue-600">
                Parcourir
              </Link>
              <Link href="/listings?category=VEHICLE_SALE" className="text-gray-700 hover:text-blue-600">
                Véhicules
              </Link>
              <Link href="/listings?category=EQUIPMENT_RENTAL" className="text-gray-700 hover:text-blue-600">
                Matériels
              </Link>
              <Link href="/listings?category=SERVICES" className="text-gray-700 hover:text-blue-600">
                Services
              </Link>
              
              {session ? (
                <>
                  <Link href="/dashboard" className="text-gray-700 hover:text-blue-600">
                    Tableau de bord
                  </Link>
                  <Link href="/listings/create" className="text-gray-700 hover:text-blue-600">
                    Publier une annonce
                  </Link>
                  <button
                    onClick={() => signOut()}
                    className="text-left text-gray-700 hover:text-blue-600"
                  >
                    Déconnexion
                  </button>
                </>
              ) : (
                <>
                  <Link href="/auth/signin" className="text-gray-700 hover:text-blue-600">
                    Connexion
                  </Link>
                  <Link href="/auth/signup" className="text-gray-700 hover:text-blue-600">
                    Inscription
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}