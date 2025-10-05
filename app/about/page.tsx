export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            About HealthSmart Assistant
          </h1>
          <div className="prose max-w-none">
            <p className="text-lg text-gray-600 mb-6">
              HealthSmart Assistant is your comprehensive healthcare companion,
              designed to help you navigate the complex world of healthcare with
              confidence and ease.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  Our Mission
                </h2>
                <p className="text-gray-600 mb-4">
                  To empower individuals with AI-powered healthcare guidance,
                  making quality healthcare accessible and understandable for
                  everyone.
                </p>
                <p className="text-gray-600">
                  We believe that everyone deserves access to reliable health
                  information and quality healthcare services, regardless of
                  their background or circumstances.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  Our Vision
                </h2>
                <p className="text-gray-600 mb-4">
                  To create a world where healthcare navigation is simple,
                  transparent, and personalized to each individual's unique
                  needs.
                </p>
                <p className="text-gray-600">
                  We envision a future where technology and healthcare work
                  together seamlessly to improve patient outcomes and
                  experiences.
                </p>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold text-blue-900 mb-4">
                Key Features
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-2 text-blue-700">
                  <li>• AI-Powered Health Guidance</li>
                  <li>• Prescription Savings Tools</li>
                  <li>• Doctor Search & Booking</li>
                  <li>• Health Information Library</li>
                </ul>
                <ul className="space-y-2 text-blue-700">
                  <li>• Wellness Product Shop</li>
                  <li>• Emergency Health Resources</li>
                  <li>• Personalized Recommendations</li>
                  <li>• 24/7 Health Support</li>
                </ul>
              </div>
            </div>

            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Get Started Today
              </h2>
              <p className="text-gray-600 mb-6">
                Join thousands of users who trust HealthSmart Assistant for
                their healthcare needs.
              </p>
              <a href="/">
                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Get Started
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
