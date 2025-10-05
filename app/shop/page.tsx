export default function ShopPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Health & Wellness Shop
          </h1>
          <div className="prose max-w-none">
            <p className="text-lg text-gray-600 mb-6">
              Discover a wide range of health and wellness products to support
              your healthcare journey.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-gray-500">Product Image</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Health Monitors
                </h3>//
                <p className="text-gray-600 text-sm">
                  Blood pressure monitors, glucose meters, and more.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-gray-500">Product Image</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Supplements
                </h3>
                <p className="text-gray-600 text-sm">
                  Vitamins, minerals, and nutritional supplements.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-gray-500">Product Image</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Fitness Equipment
                </h3>
                <p className="text-gray-600 text-sm">
                  Home fitness equipment and accessories.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-gray-500">Product Image</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Wellness Products
                </h3>
                <p className="text-gray-600 text-sm">
                  Essential oils, relaxation aids, and wellness tools.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
