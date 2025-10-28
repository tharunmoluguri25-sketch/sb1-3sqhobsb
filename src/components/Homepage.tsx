import { useState } from 'react';
import { ShoppingBag, Package, Truck, Film, Car, Zap, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import AuthModal from './AuthModal';

type Page = 'home' | 'products' | 'contact';

interface HomepageProps {
  onNavigate: (page: Page) => void;
}

const Homepage = ({ onNavigate }: HomepageProps) => {
  const { user, signOut } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const services = [
    {
      icon: ShoppingBag,
      title: 'E-Commerce',
      description: 'Shop from Amazon, Flipkart, Myntra',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Package,
      title: 'Daily Essentials',
      description: 'Quick delivery via Blinkit',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Truck,
      title: 'Food Delivery',
      description: 'Order from Zomato & Swiggy',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Car,
      title: 'Ride Booking',
      description: 'Book cabs via Ola & Uber',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Film,
      title: 'Entertainment',
      description: 'Book tickets on BookMyShow',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Zap,
      title: 'Instant Delivery',
      description: 'Fast & reliable service',
      color: 'from-violet-500 to-purple-500',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                One Touch
              </span>
            </div>
            <div className="flex items-center space-x-8">
              <button
                onClick={() => onNavigate('home')}
                className="text-gray-900 hover:text-blue-600 font-medium transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => onNavigate('products')}
                className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
              >
                Products
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
              >
                Contact
              </button>
              {user ? (
                <div className="flex items-center space-x-4">
                  <span className="text-gray-700 text-sm flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>{user.email}</span>
                  </span>
                  <button
                    onClick={handleSignOut}
                    className="flex items-center space-x-1 text-gray-600 hover:text-red-600 font-medium transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Everything You Need,
              <span className="block mt-2 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                One Touch Away
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Your all-in-one platform for shopping, food delivery, ride booking, and entertainment.
              Experience seamless service across multiple platforms.
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => onNavigate('products')}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
              >
                Browse Products
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors"
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Access multiple platforms through a single, unified experience
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-transparent hover:-translate-y-1"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-600 to-cyan-500">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <div>
              <div className="text-5xl font-bold mb-2">5+</div>
              <div className="text-xl opacity-90">Integrated Platforms</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">24/7</div>
              <div className="text-xl opacity-90">Customer Support</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">100%</div>
              <div className="text-xl opacity-90">Satisfaction Guarantee</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">One Touch</span>
          </div>
          <p className="text-gray-400">© 2025 One Touch. All rights reserved.</p>
        </div>
      </footer>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  );
};

export default Homepage;
