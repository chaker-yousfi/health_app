export default function PrescriptionSavingsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Prescription Savings
          </h1>
          <div className="prose max-w-none">
            <p className="text-lg text-gray-600 mb-6">
              Find the best deals on your prescription medications and save
              money on your healthcare costs.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-blue-900 mb-3">
                  Generic Alternatives
                </h3>
                <p className="text-blue-700">
                  Compare generic versions of your medications to save up to 80%
                  on costs.
                </p>
              </div>

              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-green-900 mb-3">
                  Coupon Programs
                </h3>
                <p className="text-green-700">
                  Access manufacturer coupons and discount programs for your
                  prescriptions.
                </p>
              </div>

              <div className="bg-purple-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-purple-900 mb-3">
                  Pharmacy Comparison
                </h3>
                <p className="text-purple-700">
                  Compare prices across different pharmacies to find the best
                  deals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
