import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mango Varieties - Premium Alphonso, Kent & Ataulfo Mangoes",
  description: "Explore our selection of premium mango varieties including Alphonso, Kent, Ataulfo, Keitt, and Tommy Atkins. Each variety offers unique flavors and textures.",
  keywords: "Alphonso mango, Kent mango, Ataulfo mango, mango varieties, premium mangoes",
};

const mangoVarieties = [
  {
    name: "Alphonso",
    emoji: "🥭",
    price: "$8.99/lb",
    season: "March - June",
    origin: "India",
    description: "Known as the 'King of Mangoes', Alphonso mangoes are prized for their rich, creamy texture and incredibly sweet, aromatic flavor. Perfect for eating fresh or making desserts.",
    features: ["Non-fibrous", "Saffron color", "Intense aroma", "Smooth texture"],
    color: "from-yellow-400 to-orange-500",
  },
  {
    name: "Kent",
    emoji: "🥭",
    price: "$6.99/lb",
    season: "June - August",
    origin: "Florida, USA",
    description: "Large, oval-shaped mangoes with juicy, sweet flesh. Kent mangoes are virtually fiber-free and have a rich, sweet flavor with minimal tartness.",
    features: ["Large size", "Fiber-free", "Sweet taste", "Long shelf life"],
    color: "from-orange-400 to-red-500",
  },
  {
    name: "Ataulfo",
    emoji: "🥭",
    price: "$7.49/lb",
    season: "March - July",
    origin: "Mexico",
    description: "Also known as Honey or Champagne mangoes, Ataulfo mangoes have a distinctive golden color and buttery smooth, non-fibrous flesh with honey-sweet flavor.",
    features: ["Golden yellow", "Creamy texture", "Small seed", "Buttery taste"],
    color: "from-amber-400 to-yellow-500",
  },
  {
    name: "Keitt",
    emoji: "🥭",
    price: "$5.99/lb",
    season: "August - October",
    origin: "Florida, USA",
    description: "One of the latest varieties to ripen, Keitt mangoes are large with a sweet, fruity flavor. They remain green even when ripe and have minimal fiber.",
    features: ["Stays green", "Mild sweet flavor", "Large fruit", "Extended season"],
    color: "from-green-400 to-lime-500",
  },
  {
    name: "Tommy Atkins",
    emoji: "🥭",
    price: "$4.99/lb",
    season: "March - July",
    origin: "Florida, USA",
    description: "The most widely grown commercial mango variety. Tommy Atkins mangoes are firm with a mild, sweet flavor and excellent shipping qualities.",
    features: ["Vibrant red blush", "Firm flesh", "Long shelf life", "Good for cooking"],
    color: "from-red-400 to-pink-500",
  },
  {
    name: "Francis",
    emoji: "🥭",
    price: "$7.99/lb",
    season: "June - August",
    origin: "Haiti",
    description: "A Haitian variety with exceptional sweetness and rich flavor. Francis mangoes have a unique spicy undertone that sets them apart from other varieties.",
    features: ["Spicy notes", "Intensely sweet", "Smooth flesh", "Small to medium"],
    color: "from-yellow-500 to-orange-600",
  },
];

export default function VarietiesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-500 to-orange-500 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our Mango Varieties 🥭
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Discover our premium selection of the world's finest mango varieties. Each one hand-picked for exceptional quality, flavor, and freshness.
          </p>
        </div>
      </section>

      {/* Varieties Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mangoVarieties.map((variety) => (
              <article key={variety.name} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1">
                <div className={`bg-gradient-to-br ${variety.color} p-12 flex justify-center items-center`}>
                  <span className="text-9xl" role="img" aria-label={`${variety.name} mango`}>{variety.emoji}</span>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h2 className="text-3xl font-bold text-gray-900">{variety.name}</h2>
                    <span className="text-2xl font-bold text-orange-600">{variety.price}</span>
                  </div>
                  
                  <div className="flex gap-4 text-sm text-gray-600 mb-4">
                    <span>🌍 {variety.origin}</span>
                    <span>📅 {variety.season}</span>
                  </div>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">{variety.description}</p>
                  
                  <div className="border-t border-gray-200 pt-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Key Features:</h3>
                    <ul className="grid grid-cols-2 gap-2">
                      {variety.features.map((feature) => (
                        <li key={feature} className="text-sm text-gray-600 flex items-center">
                          <span className="text-orange-500 mr-2">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mango Facts Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Mango Facts 🥭</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl">
              <div className="text-5xl mb-3">🌍</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">1000+ Varieties</h3>
              <p className="text-gray-700">Over 1000 mango varieties exist worldwide</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-yellow-100 to-amber-100 rounded-xl">
              <div className="text-5xl mb-3">🌳</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Ancient Fruit</h3>
              <p className="text-gray-700">Cultivated for over 4000 years</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl">
              <div className="text-5xl mb-3">🥇</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Most Consumed</h3>
              <p className="text-gray-700">Most eaten tropical fruit globally</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-amber-100 to-yellow-100 rounded-xl">
              <div className="text-5xl mb-3">💪</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Nutrient Rich</h3>
              <p className="text-gray-700">High in vitamins A, C, and fiber</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Order Your Favorite Variety Today! 🥭
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Contact us to place your order and experience the sweetest mangoes delivered fresh to your door.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-orange-600 px-10 py-5 rounded-full font-bold text-xl hover:bg-amber-50 transition-colors shadow-xl"
          >
            Contact Us
          </a>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "itemListElement": mangoVarieties.map((variety, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "item": {
                "@type": "Product",
                "name": `${variety.name} Mango`,
                "description": variety.description,
                "offers": {
                  "@type": "Offer",
                  "price": variety.price.replace("$", "").replace("/lb", ""),
                  "priceCurrency": "USD",
                },
              },
            })),
          }),
        }}
      />
    </main>
  );
}
