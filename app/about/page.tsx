import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Golden Mango Farm - Our Story and Commitment",
  description: "Learn about Golden Mango Farm's journey in cultivating premium organic mangoes. Three generations of expertise delivering the finest tropical fruit.",
  keywords: "mango farm, organic mangoes, sustainable farming, tropical fruit farm",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-500 to-orange-500 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our Story 🥭
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Three generations of passion, expertise, and love for the finest tropical fruit
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <div className="text-center mb-8">
              <span className="text-8xl">🌳</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">From Seed to Sweet Success</h2>
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p>
                Golden Mango Farm began in 1965 when our founder, Roberto Martinez, planted the first mango saplings on a small plot of tropical land. 
                What started as a humble family orchard has blossomed into one of the region's most respected mango farms, spanning over 200 acres of lush, 
                organic farmland.
              </p>
              <p>
                For nearly six decades, we've dedicated ourselves to perfecting the art of mango cultivation. Our commitment to sustainable, 
                organic farming practices ensures that every mango we grow is not only delicious but also environmentally responsible. 
                We believe that the best fruit comes from healthy soil, clean water, and natural growing methods.
              </p>
              <p>
                Today, three generations of the Martinez family work side by side, combining traditional wisdom with modern agricultural science. 
                Each mango is hand-selected at peak ripeness, ensuring you receive fruit that's bursting with flavor and nutrition.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="text-6xl mb-4">🌱</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">100% Organic</h3>
              <p className="text-gray-600">
                No pesticides, no chemicals. Just pure, natural goodness grown the way nature intended.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-6xl mb-4">♻️</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Sustainable</h3>
              <p className="text-gray-600">
                We protect our land for future generations through responsible farming practices.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-6xl mb-4">👨‍🌾</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Family Owned</h3>
              <p className="text-gray-600">
                Three generations of expertise and passion in every single mango.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-6xl mb-4">⭐</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Quality First</h3>
              <p className="text-gray-600">
                We never compromise. Only the finest mangoes make it from our farm to your table.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Our Growing Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="bg-gradient-to-br from-green-400 to-emerald-500 w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4">
                1️⃣
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Nurturing</h3>
              <p className="text-gray-600">
                Our mango trees are carefully tended with organic fertilizers, natural pest control, and expert pruning techniques 
                to ensure optimal fruit production.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="bg-gradient-to-br from-yellow-400 to-amber-500 w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4">
                2️⃣
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Harvesting</h3>
              <p className="text-gray-600">
                Each mango is hand-picked at peak ripeness by experienced farmers who know exactly when fruit has reached 
                perfect sweetness and texture.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="bg-gradient-to-br from-orange-400 to-red-500 w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4">
                3️⃣
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Delivering</h3>
              <p className="text-gray-600">
                Within 24 hours of harvest, your mangoes are carefully packaged and shipped to ensure they arrive fresh, 
                delicious, and ready to enjoy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-amber-100 to-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="text-7xl mb-4">👴</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Roberto Martinez</h3>
              <p className="text-orange-600 font-semibold mb-3">Founder & Master Grower</p>
              <p className="text-gray-600">
                With 60 years of experience, Roberto's expertise is unmatched in the art of mango cultivation.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="text-7xl mb-4">👨‍🌾</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Carlos Martinez</h3>
              <p className="text-orange-600 font-semibold mb-3">Farm Manager</p>
              <p className="text-gray-600">
                Carlos oversees daily operations, ensuring sustainable practices and premium quality in every harvest.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="text-7xl mb-4">👩‍🌾</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Sofia Martinez</h3>
              <p className="text-orange-600 font-semibold mb-3">Quality Director</p>
              <p className="text-gray-600">
                Sofia ensures every mango meets our rigorous quality standards before it reaches your door.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Join the Golden Mango Family! 🥭
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Experience the difference that passion, expertise, and three generations of care make.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-orange-600 px-10 py-5 rounded-full font-bold text-xl hover:bg-amber-50 transition-colors shadow-xl"
          >
            Get In Touch
          </a>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Golden Mango Farm",
            "description": "Premium organic mango farm with three generations of expertise",
            "foundingDate": "1965",
            "founder": {
              "@type": "Person",
              "name": "Roberto Martinez",
            },
          }),
        }}
      />
    </main>
  );
}
