export default function FindDoctorPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Find a Doctor
          </h1>
          <div className="prose max-w-none">
            <p className="text-lg text-gray-600 mb-6">
              Connect with qualified healthcare providers in your area. Search
              by specialty, location, and availability.
            </p>

            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Search Filters
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Specialty
                  </label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>All Specialties</option>
                    <option>Primary Care</option>
                    <option>Cardiology</option>
                    <option>Dermatology</option>
                    <option>Pediatrics</option>
                    <option>Orthopedics</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    placeholder="City, State, or ZIP"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Insurance
                  </label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>All Insurance</option>
                    <option>Blue Cross Blue Shield</option>
                    <option>Aetna</option>
                    <option>Cigna</option>
                    <option>UnitedHealth</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                    Search Doctors
                  </button>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-blue-600 font-semibold text-lg">
                      JD
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Dr. John Smith
                    </h3>
                    <p className="text-gray-600">Primary Care Physician</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  Experienced primary care physician with 15+ years of practice.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-green-600 font-medium">
                    Available Today
                  </span>
                  <button className="text-blue-600 hover:text-blue-700 font-medium">
                    Book Appointment
                  </button>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-green-600 font-semibold text-lg">
                      MJ
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Dr. Maria Johnson
                    </h3>
                    <p className="text-gray-600">Cardiologist</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  Specialized in heart health and cardiovascular diseases.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-yellow-600 font-medium">
                    Available Tomorrow
                  </span>
                  <button className="text-blue-600 hover:text-blue-700 font-medium">
                    Book Appointment
                  </button>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-purple-600 font-semibold text-lg">
                      RW
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Dr. Robert Wilson
                    </h3>
                    <p className="text-gray-600">Dermatologist</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  Expert in skin health and dermatological treatments.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-green-600 font-medium">
                    Available Today
                  </span>
                  <button className="text-blue-600 hover:text-blue-700 font-medium">
                    Book Appointment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
