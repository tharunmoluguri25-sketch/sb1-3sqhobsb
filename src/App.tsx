import { useState } from 'react';
import Homepage from './components/Homepage';
import ProductList from './components/ProductList';
import Contact from './components/Contact';
import OrdersPage from './components/OrdersPage';

type Page = 'home' | 'products' | 'contact' | 'orders';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Homepage onNavigate={setCurrentPage} />;
      case 'products':
        return <ProductList onNavigate={setCurrentPage} />;
      case 'contact':
        return <Contact onNavigate={setCurrentPage} />;
      case 'orders':
        return <OrdersPage onNavigate={setCurrentPage} />;
      default:
        return <Homepage onNavigate={setCurrentPage} />;
    }
  };

  return <div className="min-h-screen bg-white">{renderPage()}</div>;
}

export default App;
