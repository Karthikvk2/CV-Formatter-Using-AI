import React, { useState, useEffect } from "react";
import { useCvFormatter } from "./hooks/useCvFormatter";
import { useRegistrationForm } from "./hooks/useRegistrationForm";
import { exportToPdf, exportRegistrationForm } from "./utils/pdfGenerator";
import Header from "./components/Header";
import Dropzone from "./components/Dropzone";
import CVPreview from "./components/CVPreview";
import RegistrationForm from "./components/RegistrationForm";
import { LoadingSpinner } from "./components/ui/LoadingSpinner";
import { ErrorMessage } from "./components/ui/ErrorMessage";
import ActionButtons from "./components/ActionButtons";

function App() {
  const {
    formattedCv,
    rawText,
    isLoading,
    error,
    setError,
    candidatePhoto,
    handleCvDrop,
    handlePhotoDrop,
    handleContentUpdate,
    startOver,
  } = useCvFormatter();

  const { formData, setFormData, errors, isFormValid, saveForm } =
    useRegistrationForm(formattedCv);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleExportCv = () => {
    if (formattedCv) exportToPdf(formattedCv, candidatePhoto);
  };

  const handleExportRegistration = async () => {
    try {
      await saveForm();
      exportRegistrationForm(formData);
    } catch (apiError) {
      setError(apiError.message);
    }
  };

  const renderContent = () => {
    if (isLoading) return <LoadingSpinner />;

    if (formattedCv) {
      return (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-8">
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Original Extracted Text
              </h2>
              <div className="h-[70vh] overflow-y-auto border rounded-md p-4 bg-gray-50 text-sm text-gray-700 font-sans">
                {rawText.split(/\n\s*\n|\s{4,}/).map((paragraph, index) => (
                  <p key={index} className="mb-2">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Formatted & Editable CV
              </h2>
              <CVPreview
                cvData={formattedCv}
                photo={candidatePhoto}
                onPhotoDrop={handlePhotoDrop}
                onContentUpdate={handleContentUpdate}
              />
            </div>
          </div>
          <div className="border-t border-gray-200"></div>
          <section>
            <RegistrationForm
              formData={formData}
              setFormData={setFormData}
              errors={errors}
            />
          </section>
          <div className="border-t border-gray-200"></div>
          <section className="space-y-4">
            <div className="relative flex items-start">
              <div className="flex h-5 items-center">
                <input
                  id="confirmation"
                  name="confirmation"
                  type="checkbox"
                  checked={isConfirmed}
                  disabled={!isFormValid}
                  onChange={(e) => setIsConfirmed(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 disabled:bg-gray-200 disabled:cursor-not-allowed"
                />
              </div>
              <div className="ml-3 text-sm">
                <label
                  htmlFor="confirmation"
                  className={`font-medium ${
                    isFormValid ? "text-gray-700" : "text-gray-400"
                  }`}
                >
                  I confirm that all details in the CV and Registration Form are
                  correct.
                </label>
                {!isFormValid && (
                  <p className="text-xs text-red-600">
                    Please fill out all required fields to continue.
                  </p>
                )}
              </div>
            </div>
            <ActionButtons
              onExportCv={handleExportCv}
              onStartOver={startOver}
              onExportRegistration={handleExportRegistration}
              isConfirmed={isConfirmed}
            />
          </section>
        </div>
      );
    }
    return <Dropzone onDrop={handleCvDrop} />;
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Header />
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          {error && <ErrorMessage message={error} />}
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
