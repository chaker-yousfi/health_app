export default function HealthInformationPage() {
  // Sample health data - in a real app, this would come from props or API
  const healthData = {
    demographics: {
      gender: "male",
      state: "CA",
      zip_code: "90210",
    },
    health_conditions: [
      {
        condition: "type 2 diabetes",
        diagnosed_year: 2020,
        severity: "moderate",
        managed: true,
      },
      {
        condition: "hypertension",
        diagnosed_year: 2019,
        severity: "mild",
        managed: true,
      },
    ],
    current_symptoms: [
      {
        symptom: "frequent thirst",
        severity: "moderate",
        duration_days: 30,
      },
      {
        symptom: "fatigue",
        severity: "mild",
        duration_days: 60,
      },
    ],
    medications: [
      {
        name: "metformin",
        dosage: "500mg",
        frequency: "twice daily",
        for_condition: "type 2 diabetes",
      },
      {
        name: "lisinopril",
        dosage: "10mg",
        frequency: "once daily",
        for_condition: "hypertension",
      },
    ],
    lifestyle_factors: {
      smoking_status: "never",
      alcohol_consumption: "occasional",
      exercise_frequency: "2-3 times per week",
      diet: "mixed",
    },
    vital_signs: {
      last_recorded_bp: "130/85",
      last_recorded_weight_kg: 85,
      height_cm: 178,
    },
    insurance_information: {
      has_insurance: true,
      insurance_type: "employer",
      is_satisfied: false,
    },
    technology_access: {
      has_smartphone: true,
      has_internet: true,
      comfort_with_tech: "high",
    },
    emergency_flags: {
      chest_pain_recent: false,
      shortness_of_breath: false,
      severe_bleeding: false,
      suicidal_thoughts: false,
    },
    conversation_context: {
      current_flow: "chronic_care_management",
      last_service_discussed: "remote_patient_monitoring",
      questions_answered: ["age", "conditions", "medications"],
      pending_questions: ["insurance_details", "device_access"],
    },
    service_preferences: {
      preferred_communication: "text",
      availability: "evenings",
      health_goals: ["better_sugar_control", "weight_management"],
    },
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "mild":
        return "text-green-600 bg-green-100";
      case "moderate":
        return "text-yellow-600 bg-yellow-100";
      case "severe":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusColor = (status: boolean) => {
    return status ? "text-green-600 bg-green-100" : "text-red-600 bg-red-100";
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Health Information Dashboard
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Your comprehensive health profile and medical information.
          </p>

          {/* Demographics Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Demographics
            </h2>
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <span className="text-sm font-medium text-blue-700">
                    Gender:
                  </span>
                  <p className="text-blue-900 capitalize">
                    {healthData.demographics.gender}
                  </p>
                </div>
                <div>
                  <span className="text-sm font-medium text-blue-700">
                    State:
                  </span>
                  <p className="text-blue-900">
                    {healthData.demographics.state}
                  </p>
                </div>
                <div>
                  <span className="text-sm font-medium text-blue-700">
                    ZIP Code:
                  </span>
                  <p className="text-blue-900">
                    {healthData.demographics.zip_code}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Health Conditions */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Health Conditions
            </h2>
            <div className="space-y-4">
              {healthData.health_conditions.map((condition, index) => (
                <div
                  key={index}
                  className="bg-red-50 p-6 rounded-lg border-l-4 border-red-400"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-red-900 capitalize">
                      {condition.condition}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(
                        condition.severity
                      )}`}
                    >
                      {condition.severity}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-red-700 font-medium">
                        Diagnosed:
                      </span>
                      <p className="text-red-900">{condition.diagnosed_year}</p>
                    </div>
                    <div>
                      <span className="text-red-700 font-medium">Managed:</span>
                      <span
                        className={`ml-2 px-2 py-1 rounded text-xs ${getStatusColor(
                          condition.managed
                        )}`}
                      >
                        {condition.managed ? "Yes" : "No"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Current Symptoms */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Current Symptoms
            </h2>
            <div className="space-y-4">
              {healthData.current_symptoms.map((symptom, index) => (
                <div
                  key={index}
                  className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-400"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-yellow-900 capitalize">
                      {symptom.symptom}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(
                        symptom.severity
                      )}`}
                    >
                      {symptom.severity}
                    </span>
                  </div>
                  <div className="text-sm">
                    <span className="text-yellow-700 font-medium">
                      Duration:
                    </span>
                    <span className="text-yellow-900 ml-2">
                      {symptom.duration_days} days
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Medications */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Current Medications
            </h2>
            <div className="space-y-4">
              {healthData.medications.map((medication, index) => (
                <div
                  key={index}
                  className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-400"
                >
                  <h3 className="text-lg font-semibold text-purple-900 mb-2 capitalize">
                    {medication.name}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-purple-700 font-medium">
                        Dosage:
                      </span>
                      <p className="text-purple-900">{medication.dosage}</p>
                    </div>
                    <div>
                      <span className="text-purple-700 font-medium">
                        Frequency:
                      </span>
                      <p className="text-purple-900 capitalize">
                        {medication.frequency}
                      </p>
                    </div>
                    <div>
                      <span className="text-purple-700 font-medium">For:</span>
                      <p className="text-purple-900 capitalize">
                        {medication.for_condition}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Two Column Layout for remaining sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Lifestyle Factors */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Lifestyle Factors
              </h2>
              <div className="bg-green-50 p-6 rounded-lg">
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-green-700">
                      Smoking Status:
                    </span>
                    <p className="text-green-900 capitalize">
                      {healthData.lifestyle_factors.smoking_status}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-green-700">
                      Alcohol Consumption:
                    </span>
                    <p className="text-green-900 capitalize">
                      {healthData.lifestyle_factors.alcohol_consumption}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-green-700">
                      Exercise Frequency:
                    </span>
                    <p className="text-green-900 capitalize">
                      {healthData.lifestyle_factors.exercise_frequency}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-green-700">
                      Diet:
                    </span>
                    <p className="text-green-900 capitalize">
                      {healthData.lifestyle_factors.diet}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Vital Signs */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Vital Signs
              </h2>
              <div className="bg-indigo-50 p-6 rounded-lg">
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-indigo-700">
                      Blood Pressure:
                    </span>
                    <p className="text-indigo-900">
                      {healthData.vital_signs.last_recorded_bp}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-indigo-700">
                      Weight:
                    </span>
                    <p className="text-indigo-900">
                      {healthData.vital_signs.last_recorded_weight_kg} kg
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-indigo-700">
                      Height:
                    </span>
                    <p className="text-indigo-900">
                      {healthData.vital_signs.height_cm} cm
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Insurance Information */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Insurance Information
              </h2>
              <div className="bg-teal-50 p-6 rounded-lg">
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-teal-700">
                      Has Insurance:
                    </span>
                    <span
                      className={`ml-2 px-2 py-1 rounded text-xs ${getStatusColor(
                        healthData.insurance_information.has_insurance
                      )}`}
                    >
                      {healthData.insurance_information.has_insurance
                        ? "Yes"
                        : "No"}
                    </span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-teal-700">
                      Type:
                    </span>
                    <p className="text-teal-900 capitalize">
                      {healthData.insurance_information.insurance_type}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-teal-700">
                      Satisfied:
                    </span>
                    <span
                      className={`ml-2 px-2 py-1 rounded text-xs ${getStatusColor(
                        healthData.insurance_information.is_satisfied
                      )}`}
                    >
                      {healthData.insurance_information.is_satisfied
                        ? "Yes"
                        : "No"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Technology Access */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Technology Access
              </h2>
              <div className="bg-cyan-50 p-6 rounded-lg">
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-cyan-700">
                      Smartphone:
                    </span>
                    <span
                      className={`ml-2 px-2 py-1 rounded text-xs ${getStatusColor(
                        healthData.technology_access.has_smartphone
                      )}`}
                    >
                      {healthData.technology_access.has_smartphone
                        ? "Yes"
                        : "No"}
                    </span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-cyan-700">
                      Internet:
                    </span>
                    <span
                      className={`ml-2 px-2 py-1 rounded text-xs ${getStatusColor(
                        healthData.technology_access.has_internet
                      )}`}
                    >
                      {healthData.technology_access.has_internet ? "Yes" : "No"}
                    </span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-cyan-700">
                      Tech Comfort:
                    </span>
                    <p className="text-cyan-900 capitalize">
                      {healthData.technology_access.comfort_with_tech}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Flags */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Emergency Status
            </h2>
            <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-400">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <span className="text-sm font-medium text-orange-700">
                    Chest Pain:
                  </span>
                  <span
                    className={`ml-2 px-2 py-1 rounded text-xs ${getStatusColor(
                      !healthData.emergency_flags.chest_pain_recent
                    )}`}
                  >
                    {healthData.emergency_flags.chest_pain_recent
                      ? "Yes"
                      : "No"}
                  </span>
                </div>
                <div>
                  <span className="text-sm font-medium text-orange-700">
                    Shortness of Breath:
                  </span>
                  <span
                    className={`ml-2 px-2 py-1 rounded text-xs ${getStatusColor(
                      !healthData.emergency_flags.shortness_of_breath
                    )}`}
                  >
                    {healthData.emergency_flags.shortness_of_breath
                      ? "Yes"
                      : "No"}
                  </span>
                </div>
                <div>
                  <span className="text-sm font-medium text-orange-700">
                    Severe Bleeding:
                  </span>
                  <span
                    className={`ml-2 px-2 py-1 rounded text-xs ${getStatusColor(
                      !healthData.emergency_flags.severe_bleeding
                    )}`}
                  >
                    {healthData.emergency_flags.severe_bleeding ? "Yes" : "No"}
                  </span>
                </div>
                <div>
                  <span className="text-sm font-medium text-orange-700">
                    Suicidal Thoughts:
                  </span>
                  <span
                    className={`ml-2 px-2 py-1 rounded text-xs ${getStatusColor(
                      !healthData.emergency_flags.suicidal_thoughts
                    )}`}
                  >
                    {healthData.emergency_flags.suicidal_thoughts
                      ? "Yes"
                      : "No"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Service Preferences */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Service Preferences
            </h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <span className="text-sm font-medium text-gray-700">
                    Communication:
                  </span>
                  <p className="text-gray-900 capitalize">
                    {healthData.service_preferences.preferred_communication}
                  </p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-700">
                    Availability:
                  </span>
                  <p className="text-gray-900 capitalize">
                    {healthData.service_preferences.availability}
                  </p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-700">
                    Health Goals:
                  </span>
                  <div className="mt-1">
                    {healthData.service_preferences.health_goals.map(
                      (goal, index) => (
                        <span
                          key={index}
                          className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mr-2 mb-1"
                        >
                          {goal.replace("_", " ")}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
