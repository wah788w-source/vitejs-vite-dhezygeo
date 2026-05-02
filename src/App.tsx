import React, { useState, useEffect } from 'react';
import {
  Search,
  ChevronLeft,
  Phone,
  User,
  Droplet,
  Leaf,
  X,
} from 'lucide-react';

// --- Data ---
const products = [
  {
    id: 1,
    name: 'Zargam Growth Boost',
    rate: 'PKR 1500',
    shortDesc: 'Promotes hair growth and reduces fall.',
    fullDetails:
      'Our signature blend of natural oils is designed to nourish hair follicles, stimulate growth, and strengthen strands from root to tip.',
    benefits: [
      'Accelerates hair growth',
      'Reduces hair fall',
      'Strengthens roots',
    ],
    usage:
      'Apply generously to the scalp and massage gently for 10-15 minutes. Leave it on for at least 2 hours or overnight for best results.',
  },
  {
    id: 2,
    name: 'Zargam Shine & Strength',
    rate: 'PKR 1300',
    shortDesc: 'Adds a lustrous shine and strengthens hair.',
    fullDetails:
      "Enriched with vitamins and essential fatty acids, this oil restores your hair's natural shine and vitality, making it strong and resilient.",
    benefits: [
      'Adds brilliant shine',
      'Prevents breakage',
      'Softens hair texture',
    ],
    usage:
      'Warm a small amount of oil and apply from mid-lengths to ends. Leave it on for 30 minutes.',
  },
  {
    id: 3,
    name: 'Zargam Anti-Dandruff Herbal',
    rate: 'PKR 1400',
    shortDesc: 'Effective relief from dandruff and itchy scalp.',
    fullDetails:
      'Formulated with potent herbal extracts like neem and tea tree, this oil effectively combats dandruff and soothes an itchy, flaky scalp.',
    benefits: ['Controls dandruff', 'Soothes itchy scalp', 'Clears flakes'],
    usage:
      'Massage directly onto the scalp, focusing on affected areas. Leave on for 1 hour.',
  },
  {
    id: 4,
    name: 'Zargam Nourishing Scalp Oil',
    rate: 'PKR 1200',
    shortDesc: 'Deeply nourishes a dry, flaky scalp.',
    fullDetails:
      'A deeply hydrating oil that penetrates the scalp to provide long-lasting moisture, preventing dryness and flakiness.',
    benefits: ['Hydrates scalp', 'Prevents dryness', 'Improves scalp health'],
    usage:
      'Massage into the scalp and leave on for at least 1 hour before washing.',
  },
  {
    id: 5,
    name: 'Zargam Volume & Thickness',
    rate: 'PKR 1600',
    shortDesc: 'Adds volume and thickness to thin hair.',
    fullDetails:
      'This lightweight oil helps to plump up hair strands, giving your hair a fuller and thicker appearance without weighing it down.',
    benefits: [
      'Increases hair volume',
      'Makes hair look thicker',
      'Non-greasy formula',
    ],
    usage:
      'Apply to damp hair, focusing on the roots and mid-lengths. Style as usual.',
  },
  {
    id: 6,
    name: 'Zargam Repair & Restore',
    rate: 'PKR 1450',
    shortDesc: 'Repairs damaged hair and split ends.',
    fullDetails:
      'An intensive repair treatment that reconstructs damaged hair fibers, seals split ends, and restores elasticity to brittle hair.',
    benefits: ['Repairs damage', 'Seals split ends', 'Restores elasticity'],
    usage:
      'Apply generously to damaged areas and split ends. Leave on for 2-3 hours.',
  },
  {
    id: 7,
    name: 'Zargam Colour Protection',
    rate: 'PKR 1350',
    shortDesc: 'Protects and prolongs hair color vibrancy.',
    fullDetails:
      'Specially formulated to lock in hair color, prevent fading, and protect your hair from environmental stressors that can dull its vibrancy.',
    benefits: ['Locks in color', 'Prevents fading', 'Adds UV protection'],
    usage:
      'Apply a small amount to colored hair before sun exposure or swimming.',
  },
  {
    id: 8,
    name: 'Zargam Softening Serum Oil',
    rate: 'PKR 1100',
    shortDesc: 'Makes rough, frizzy hair soft and manageable.',
    fullDetails:
      'This unique serum-oil hybrid tames frizz and flyaways, leaving your hair incredibly soft, smooth, and easy to manage.',
    benefits: ['Tames frizz', 'Softens hair', 'Improves manageability'],
    usage: 'Apply a few drops to dry or damp hair, focusing on the ends.',
  },
  {
    id: 9,
    name: 'Zargam Cooling Scalp Relief',
    rate: 'PKR 1250',
    shortDesc: 'Provides a cooling sensation to a hot, irritated scalp.',
    fullDetails:
      'Infused with menthol and peppermint, this oil provides an instant cooling effect, relieving scalp irritation and discomfort.',
    benefits: ['Cools and soothes', 'Relieves irritation', 'Refreshes scalp'],
    usage: 'Massage gently onto the scalp. You will feel a cooling sensation.',
  },
  {
    id: 10,
    name: 'Zargam Overnight Therapy',
    rate: 'PKR 1550',
    shortDesc: 'Intensive overnight treatment for deep conditioning.',
    fullDetails:
      'A rich, restorative oil that works its magic while you sleep, deeply conditioning and repairing your hair from within.',
    benefits: [
      'Deep conditioning',
      'Repairs while you sleep',
      'Wakes up to softer hair',
    ],
    usage:
      'Apply liberally to hair and scalp before bed. Cover with a shower cap and wash in the morning.',
  },
  {
    id: 11,
    name: 'Zargam Frizz Control',
    rate: 'PKR 1150',
    shortDesc: 'Controls frizz for smooth, sleek hair.',
    fullDetails:
      'Locks out humidity and smooths the hair cuticle, keeping frizz at bay and ensuring your hair stays sleek and polished all day.',
    benefits: [
      'Humidity resistant',
      'Smooths hair cuticle',
      'Long-lasting frizz control',
    ],
    usage: 'Apply a small amount to dry hair, smoothing from root to tip.',
  },
  {
    id: 12,
    name: 'Zargam Hairfall Defense',
    rate: 'PKR 1480',
    shortDesc: 'Strengthens hair roots to reduce hair fall.',
    fullDetails:
      'Fortified with natural ingredients known to strengthen hair roots and reduce breakage, this oil is your first line of defense against hair fall.',
    benefits: ['Reduces hair fall', 'Strengthens roots', 'Prevents breakage'],
    usage: 'Massage into the scalp regularly for best results.',
  },
  {
    id: 13,
    name: 'Zargam Herbal Elixir',
    rate: 'PKR 1650',
    shortDesc: 'A premium blend of rare herbal extracts for total hair health.',
    fullDetails:
      'Our most luxurious oil, combining a secret blend of rare and potent herbs to provide comprehensive care for your hair and scalp.',
    benefits: ['Total hair health', 'Premium ingredients', 'Luxurious care'],
    usage:
      'Use as a weekly treatment. Apply generously and leave on for 2 hours.',
  },
  {
    id: 14,
    name: 'Zargam Daily Care Light Oil',
    rate: 'PKR 1050',
    shortDesc: 'Lightweight oil for daily use and shine.',
    fullDetails:
      'A non-greasy, lightweight formula perfect for daily use, adding a healthy shine and protection without weighing your hair down.',
    benefits: ['Daily use', 'Lightweight', 'Adds shine'],
    usage: 'Apply a small amount daily to dry or damp hair.',
  },
  {
    id: 15,
    name: 'Zargam Split End Seal',
    rate: 'PKR 1220',
    shortDesc: 'Targets and seals split ends.',
    fullDetails:
      'A targeted treatment that temporarily seals split ends, preventing further damage and making your hair look healthier and smoother.',
    benefits: [
      'Seals split ends',
      'Prevents further damage',
      'Smoother hair ends',
    ],
    usage: 'Apply a small amount directly to the ends of your hair.',
  },
];

const contactInfo = {
  name: 'Zargam Hassan',
  phone: '+92 323 6921788',
  profileImage: '1000171899.jpg',
};

// --- Components ---

const AnimatedLogo = () => (
  <div className="flex flex-col items-center justify-center animate-fade-in-up">
    <div className="relative w-24 h-24 mb-2">
      <div className="absolute inset-0 bg-emerald-100 rounded-full animate-pulse-slow opacity-70"></div>
      <div className="absolute inset-0 flex items-center justify-center text-emerald-600">
        <DropAndLeafIcon className="w-16 h-16" />
      </div>
    </div>
    <h1 className="text-2xl font-bold text-emerald-800 tracking-wide">
      Zargam Tail Chatai
    </h1>
    <p className="text-sm text-emerald-600">Herbal Hair Care Solutions</p>
  </div>
);

const DropAndLeafIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"
      className="text-emerald-500"
      opacity="0.8"
    />
    <path
      d="M17.47 10.5a.75.75 0 0 1 1.06 0l1.25 1.25a.75.75 0 0 1-1.06 1.06l-.72-.72a6.97 6.97 0 0 1-1.56 4.17c-1.71 2.28-4.55 3.16-7.1 3.69a.75.75 0 0 1-.28-1.47c2.28-.47 4.78-1.27 6.14-3.1a5.5 5.5 0 0 0 1.04-4.82l-1.06-1.06a.75.75 0 0 1 0-1.06z"
      className="text-emerald-700"
    />
    <path
      d="M12 13.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zm0-1a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"
      className="text-white"
    />
  </svg>
);

const SplashScreen = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 3000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-b from-emerald-50 to-white">
      <AnimatedLogo />
    </div>
  );
};

const ProductCard = ({ product, onSelect }) => (
  <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition-shadow duration-300 border border-emerald-100 flex flex-col h-full">
    <div className="flex-grow">
      <h3 className="font-semibold text-lg text-gray-800 mb-1">
        {product.name}
      </h3>
      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
        {product.shortDesc}
      </p>
      <p className="font-bold text-emerald-600 mb-4">{product.rate}</p>
    </div>
    <button
      onClick={() => onSelect(product)}
      className="w-full py-2 px-4 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
    >
      View Details
    </button>
  </div>
);

const ProductDetails = ({ product, onBack }) => {
  const [showOrderPopup, setShowOrderPopup] = useState(false);
  const finalUsage = `${product.usage}\n\n**Pehly istemal karein, phir wash karein.**`;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col animate-fade-in relative">
      <header className="bg-white p-4 shadow-sm flex items-center sticky top-0 z-10">
        <button
          onClick={onBack}
          className="p-2 rounded-full hover:bg-gray-100 mr-3 transition-colors duration-300"
        >
          <ChevronLeft className="text-gray-600" />
        </button>
        <h2 className="font-semibold text-lg text-gray-800">Product Details</h2>
      </header>
      <main className="flex-grow p-4 space-y-6 pb-24">
        <div className="bg-white rounded-2xl shadow-md p-5 border border-emerald-100">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            {product.name}
          </h1>
          <p className="text-xl font-semibold text-emerald-600 mb-4">
            {product.rate}
          </p>
          <p className="text-gray-600 leading-relaxed">{product.fullDetails}</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-5 border border-emerald-100">
          <h3 className="font-semibold text-lg text-gray-800 mb-3 flex items-center">
            <Leaf className="w-5 h-5 mr-2 text-emerald-500" />
            Benefits
          </h3>
          <ul className="list-disc list-inside space-y-2 text-gray-600 ml-1">
            {product.benefits.map((benefit, index) => (
              <li key={index}>{benefit}</li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-5 border border-emerald-100">
          <h3 className="font-semibold text-lg text-gray-800 mb-3 flex items-center">
            <Droplet className="w-5 h-5 mr-2 text-emerald-500" />
            Usage Instructions
          </h3>
          <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
            {finalUsage}
          </p>
        </div>
      </main>

      {/* Sticky Order Button */}
      <div className="bg-white p-4 border-t border-gray-200 sticky bottom-0 z-10">
        <button
          onClick={() => setShowOrderPopup(true)}
          className="w-full py-3 px-4 bg-emerald-600 text-white rounded-xl font-bold text-lg hover:bg-emerald-700 transition-colors shadow-lg"
        >
          Order Now
        </button>
      </div>

      {/* Order Modal Overlay */}
      {showOrderPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl relative">
            <button
              onClick={() => setShowOrderPopup(false)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
            <h3 className="text-xl font-bold text-emerald-800 mb-2">
              Place Your Order
            </h3>
            <p className="text-gray-600 mb-5 text-sm">
              To order this product, please contact us directly:
            </p>

            <div className="space-y-4 bg-emerald-50 p-5 rounded-2xl border border-emerald-100 mb-6">
              <div>
                <p className="text-xs text-emerald-600 font-bold uppercase tracking-wider mb-1">
                  Product
                </p>
                <p className="font-semibold text-gray-800 text-lg">
                  {product.name}
                </p>
              </div>
              <div>
                <p className="text-xs text-emerald-600 font-bold uppercase tracking-wider mb-1">
                  Contact Person
                </p>
                <p className="font-semibold text-gray-800">Zargam Hassan</p>
              </div>
              <div>
                <p className="text-xs text-emerald-600 font-bold uppercase tracking-wider mb-1">
                  Phone Number
                </p>
                <p className="font-semibold text-gray-800">+92 323 6921788</p>
              </div>
            </div>

            <a
              href={`https://wa.me/923236921788?text=Hi Zargam, I want to order: ${product.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center py-3 px-4 bg-[#25D366] text-white rounded-xl font-bold hover:bg-[#20bd5a] transition-colors shadow-md"
            >
              Order via WhatsApp
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

const ContactPage = ({ onBack }) => (
  <div className="min-h-screen bg-gray-50 flex flex-col animate-fade-in">
    <header className="bg-white p-4 shadow-sm flex items-center sticky top-0 z-10">
      <button
        onClick={onBack}
        className="p-2 rounded-full hover:bg-gray-100 mr-3 transition-colors duration-300"
      >
        <ChevronLeft className="text-gray-600" />
      </button>
      <h2 className="font-semibold text-lg text-gray-800">Contact Us</h2>
    </header>
    <main className="flex-grow p-6 flex flex-col items-center justify-center space-y-6">
      <div className="w-32 h-32 rounded-full overflow-hidden shadow-lg border-4 border-emerald-100 relative">
        <img
          src={contactInfo.profileImage}
          alt={contactInfo.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://via.placeholder.com/150?text=Zargam';
          }}
        />
      </div>
      <h1 className="text-2xl font-bold text-gray-800">{contactInfo.name}</h1>
      <div className="w-full max-w-xs bg-white rounded-2xl shadow-md p-6 space-y-4 border border-emerald-100">
        <div className="flex items-center space-x-4">
          <div className="p-2 rounded-full bg-emerald-100">
            <User className="text-emerald-600 w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Name</p>
            <p className="text-gray-800 font-semibold">{contactInfo.name}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="p-2 rounded-full bg-emerald-100">
            <Phone className="text-emerald-600 w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Phone</p>
            <p className="text-gray-800 font-semibold">{contactInfo.phone}</p>
          </div>
        </div>
      </div>
    </main>
  </div>
);

const HomePage = ({ onProductSelect, onContactClick }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col animate-fade-in">
      <header className="bg-white p-4 shadow-sm sticky top-0 z-10">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-xl font-bold text-emerald-800">
              Zargam Tail Chatai
            </h1>
            <p className="text-xs text-emerald-600">Premium Herbal Hair Care</p>
          </div>
          <button
            onClick={onContactClick}
            className="p-2 rounded-full bg-emerald-100 hover:bg-emerald-200 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          >
            <User className="text-emerald-600 w-5 h-5" />
          </button>
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-emerald-500 transition-shadow duration-300 text-gray-700 placeholder-gray-400"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        </div>
      </header>
      <main className="flex-grow p-4 pb-20 overflow-y-auto">
        <h2 className="font-semibold text-lg text-gray-800 mb-4">
          Our Products
        </h2>
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onProductSelect}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-8">No products found.</p>
        )}
      </main>
    </div>
  );
};

// --- Main App Component ---
function App() {
  const [currentView, setCurrentView] = useState('splash');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    setCurrentView('product-details');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedProduct(null);
  };

  let content;
  switch (currentView) {
    case 'splash':
      content = <SplashScreen onFinish={() => setCurrentView('home')} />;
      break;
    case 'home':
      content = (
        <HomePage
          onProductSelect={handleProductSelect}
          onContactClick={() => setCurrentView('contact')}
        />
      );
      break;
    case 'product-details':
      content = (
        <ProductDetails product={selectedProduct} onBack={handleBackToHome} />
      );
      break;
    case 'contact':
      content = <ContactPage onBack={handleBackToHome} />;
      break;
    default:
      content = (
        <HomePage
          onProductSelect={handleProductSelect}
          onContactClick={() => setCurrentView('contact')}
        />
      );
  }

  return (
    <div className="font-sans antialiased text-gray-900 bg-gray-100 min-h-screen flex justify-center">
      <div className="w-full max-w-md bg-white shadow-xl overflow-hidden relative">
        {content}
      </div>
    </div>
  );
}

export default App;
