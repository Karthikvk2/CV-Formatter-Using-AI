import { useState, useEffect, useCallback } from "react";
import {
  getRegistrationByCvId,
  saveRegistration,
} from "../api/registrationService";
import { validateRegistrationForm } from "../utils/validation";

const initialRegistrationState = {
  title: "",
  firstName: "",
  lastName: "",
  jobTitle: "",
  dateOfBirth: "",
  email: "",
  mobile: "",
  address: "",
  nationality: "",
  languages: "",
  pronouns: "",
  maritalStatus: "",
  desiredSalary: "",
  workLocation: "",
  liveInOut: "",
  noticePeriod: "",
  willingToTravel: "Yes",
  hasDbs: "Yes",
  cleanLicence: "Yes",
  smokes: "No",
  hasDependants: "No",
  hasPets: "No",
  happyWithPets: "Yes",
  criminalRecord: "No",
  gender: "",
  rightToWorkUK: "",
  niNumber: "",
  emergencyContact: { name: "", telephone: "", relationship: "" },
};

export const useRegistrationForm = (formattedCv) => {
  const [formData, setFormData] = useState(initialRegistrationState);
  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    const validationErrors = validateRegistrationForm(formData);
    setErrors(validationErrors);
    setIsFormValid(Object.keys(validationErrors).length === 0);
  }, [formData]);

  useEffect(() => {
    if (formattedCv?._id) {
      const loadData = async () => {
        try {
          const existingData = await getRegistrationByCvId(formattedCv._id);
          if (existingData) {
            setFormData((prev) => ({
              ...initialRegistrationState,
              ...existingData,
            }));
          } else {
            setFormData({
              ...initialRegistrationState,
              firstName: formattedCv.name?.split(" ")[0] || "",
              lastName: formattedCv.name?.split(" ").slice(1).join(" ") || "",
              jobTitle: formattedCv.jobTitle || "",
              nationality: formattedCv.personalDetails?.nationality || "",
              languages: formattedCv.personalDetails?.languages || "",
              dateOfBirth: formattedCv.personalDetails?.dateOfBirth || "",
              email: formattedCv.personalDetails?.email || "",
            });
          }
        } catch (apiError) {
          setErrors({
            form: `Could not load registration data: ${apiError.message}`,
          });
        }
      };
      loadData();
    }
  }, [formattedCv]);

  const saveForm = async () => {
    const validationErrors = validateRegistrationForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors); // Show all errors to the user
      throw new Error("Form is incomplete or contains invalid data.");
    }
    const dataToSave = { ...formData, cvId: formattedCv._id };
    await saveRegistration(dataToSave);
  };

  return { formData, setFormData, errors, isFormValid, saveForm };
};
