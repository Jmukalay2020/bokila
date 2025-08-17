import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">B</span>
              </div>
              <span className="text-xl font-bold">Bokila</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              La plateforme de référence pour la location de matériels, les services et la vente de véhicules à Kolwezi.
            </p>
            <p className="text-sm text-gray-500">
              © 2024 Bokila. Tous droits réservés.
            </p>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/listings" className="hover:text-white transition-colors">
                  Parcourir les annonces
                </Link>
              </li>
              <li>
                <Link href="/listings/create" className="hover:text-white transition-colors">
                  Publier une annonce
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Catégories */}
          <div>
            <h3 className="font-semibold mb-4">Catégories</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/listings?category=VEHICLE_SALE" className="hover:text-white transition-colors">
                  Vente de véhicules
                </Link>
              </li>
              <li>
                <Link href="/listings?category=EQUIPMENT_RENTAL" className="hover:text-white transition-colors">
                  Location de matériels
                </Link>
              </li>
              <li>
                <Link href="/listings?category=SERVICES" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>Fait avec ❤️ pour la communauté de Kolwezi</p>
        </div>
      </div>
    </footer>
  )
}