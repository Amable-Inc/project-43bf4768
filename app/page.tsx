import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-400 via-orange-400 to-yellow-500 min-h-[600px] flex items-center">
        <div className="absolute inset-0 opacity-10">
          <div className="text-9xl absolute top-10 left-10 animate-pulse">🥭</div>
          <div className="text-9xl absolute bottom-20 right-20 animate-pulse delay-500">🥭</div>
          <div className="text-7xl absolute top-40 right-40 animate-pulse delay-1000">🥭</div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Premium Mangoes Fresh From Our Farm
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              Experience the sweetest, juiciest mangoes delivered straight to your door. 100% organic and handpicked daily.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/varieties"
                className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-amber-50 transition-colors text-center shadow-lg"
              >
                Shop Mangoes 🥭
              </Link>
              <Link
                href="/about"
                className="bg-orange-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-800 transition-colors text-center shadow-lg"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Why Choose Our Mangoes?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-6xl mb-4">🌱</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">100% Organic</h3>
              <p className="text-gray-600">Grown naturally without pesticides or harmful chemicals for pure, healthy fruit.</p>
            </div>
            <div className="text-center p-6">
              <div className="text-6xl mb-4">🚚</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Fresh Delivery</h3>
              <p className="text-gray-600">Harvested and shipped within 24 hours to ensure maximum freshness and flavor.</p>
            </div>
            <div className="text-center p-6">
              <div className="text-6xl mb-4">⭐</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Premium Quality</h3>
              <p className="text-gray-600">Only the finest mangoes make it to your table. Hand-selected by expert farmers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Varieties Preview */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">Our Mango Varieties</h2>
          <p className="text-xl text-center text-gray-600 mb-12">Discover our collection of tropical treasures</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Alphonso", emoji: "🥭", desc: "The King of Mangoes - rich, creamy, and incredibly sweet", color: "from-yellow-400 to-orange-500" },
              { name: "Kent", emoji: "🥭", desc: "Large, juicy, and fiber-free with a smooth texture", color: "from-orange-400 to-red-500" },
              { name: "Ataulfo", emoji: "🥭", desc: "Golden honey mango with buttery smooth flesh", color: "from-amber-400 to-yellow-500" },
            ].map((variety) => (
              <div key={variety.name} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow">
                <div className={`bg-gradient-to-br ${variety.color} p-8 flex justify-center items-center h-48`}>
                  <span className="text-9xl">{variety.emoji}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{variety.name}</h3>
                  <p className="text-gray-600 mb-4">{variety.desc}</p>
                  <Link href="/varieties" className="text-orange-600 font-semibold hover:text-orange-700">
                    Learn More →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/varieties"
              className="inline-block bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-amber-600 hover:to-orange-600 transition-all shadow-lg"
            >
              View All Varieties 🥭
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Taste Paradise?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Order your premium mangoes today and experience tropical perfection delivered fresh to your door.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-orange-600 px-10 py-5 rounded-full font-bold text-xl hover:bg-amber-50 transition-colors shadow-xl"
          >
            Get In Touch 🥭
          </Link>
        </div>
      </section>
    </main>
  );
}
