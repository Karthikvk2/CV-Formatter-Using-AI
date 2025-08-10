const FormInput = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  error,
  type = "text",
  required = true,
}) => {
  const labelContent = (
    <>
      {label}
      {required && <span className="text-red-500 ml-1">*</span>}
    </>
  );

  return (
    <div className="flex flex-col h-full">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {labelContent}
      </label>
      <input
        type={type}
        name={name}
        id={name}
        value={value || ""}
        onChange={onChange}
        placeholder={placeholder || ""}
        className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 sm:text-sm ${
          error
            ? "border-red-500 focus:border-red-500"
            : "border-gray-300 focus:border-indigo-500"
        }`}
      />
      <div className="mt-1 text-xs text-red-600 h-4">{error || ""}</div>
    </div>
  );
};

const FormSelect = ({ label, name, value, onChange, error }) => (
  <div className="flex flex-col h-full">
    <label htmlFor={name} className="block text-sm font-medium text-gray-700">
      {label}
    </label>
    <select
      id={name}
      name={name}
      value={value || "No"}
      onChange={onChange}
      className={`mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 sm:text-sm rounded-md ${
        error
          ? "border-red-500 focus:border-red-500"
          : "border-gray-300 focus:border-indigo-500"
      }`}
    >
      <option>Yes</option>
      <option>No</option>
    </select>
    <div className="mt-1 text-xs text-red-600 h-4">{error || ""}</div>
  </div>
);

const SectionHeader = ({ title, subtitle }) => (
  <div className="pt-8">
    <h3 className="text-lg leading-6 font-medium text-gray-900">{title}</h3>
    {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
  </div>
);

const RegistrationForm = ({ formData, setFormData, errors }) => {
  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === "mobile" || name === "emergencyContact.telephone") {
      value = value.replace(/[^0-9+\-()\s]/g, "");
    }
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  if (!formData) return <div>Loading form...</div>;

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Personal Information"
        subtitle="Fields marked with * are required."
      />
      <div className="grid grid-cols-1 gap-y-2 gap-x-4 sm:grid-cols-6">
        <div className="sm:col-span-2">
          <FormInput
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            error={errors.title}
          />
        </div>
        <div className="sm:col-span-2">
          <FormInput
            label="First Name"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            error={errors.firstName}
          />
        </div>
        <div className="sm:col-span-2">
          <FormInput
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            error={errors.lastName}
          />
        </div>
        <div className="sm:col-span-3">
          <FormInput
            label="Job Title"
            name="jobTitle"
            value={formData.jobTitle}
            onChange={handleChange}
            error={errors.jobTitle}
          />
        </div>
        <div className="sm:col-span-3">
          <FormInput
            label="Date of Birth"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            error={errors.dateOfBirth}
            type="date"
          />
        </div>
        <div className="sm:col-span-2">
          <FormInput
            label="Gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            error={errors.gender}
          />
        </div>
        <div className="sm:col-span-2">
          <FormInput
            label="Preferred Pronouns"
            name="pronouns"
            value={formData.pronouns}
            onChange={handleChange}
            error={errors.pronouns}
          />
        </div>
        <div className="sm:col-span-2">
          <FormInput
            label="Marital Status"
            name="maritalStatus"
            value={formData.maritalStatus}
            onChange={handleChange}
            error={errors.maritalStatus}
          />
        </div>
      </div>

      <SectionHeader title="Contact & Legal" />
      <div className="grid grid-cols-1 gap-y-2 gap-x-4 sm:grid-cols-6">
        <div className="sm:col-span-3">
          <FormInput
            label="Email Address"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            type="email"
          />
        </div>
        <div className="sm:col-span-3">
          <FormInput
            label="Mobile Telephone"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            error={errors.mobile}
            type="tel"
          />
        </div>
        <div className="sm:col-span-6">
          <FormInput
            label="Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            error={errors.address}
          />
        </div>
        <div className="sm:col-span-3">
          <FormInput
            label="Nationality"
            name="nationality"
            value={formData.nationality}
            onChange={handleChange}
            error={errors.nationality}
          />
        </div>
        <div className="sm:col-span-3">
          <FormInput
            label="Languages Spoken"
            name="languages"
            value={formData.languages}
            onChange={handleChange}
            error={errors.languages}
          />
        </div>
        <div className="sm:col-span-3">
          <FormInput
            label="National Insurance No."
            name="niNumber"
            value={formData.niNumber}
            onChange={handleChange}
            error={errors.niNumber}
          />
        </div>
        <div className="sm:col-span-3">
          <FormInput
            label="Right to Work in UK (Share Code)"
            name="rightToWorkUK"
            value={formData.rightToWorkUK}
            onChange={handleChange}
            error={errors.rightToWorkUK}
          />
        </div>
      </div>

      <SectionHeader title="Position & Preferences" />
      <div className="grid grid-cols-1 gap-y-2 gap-x-4 sm:grid-cols-6">
        <div className="sm:col-span-3">
          <FormInput
            label="Desired Annual Salary"
            name="desiredSalary"
            value={formData.desiredSalary}
            onChange={handleChange}
            error={errors.desiredSalary}
          />
        </div>
        <div className="sm:col-span-3">
          <FormInput
            label="Current Notice Period"
            name="noticePeriod"
            value={formData.noticePeriod}
            onChange={handleChange}
            error={errors.noticePeriod}
          />
        </div>
        <div className="sm:col-span-3">
          <FormInput
            label="Preferred Work Location"
            name="workLocation"
            value={formData.workLocation}
            onChange={handleChange}
            error={errors.workLocation}
          />
        </div>
        <div className="sm:col-span-3">
          <FormInput
            label="Live In/Out Preference"
            name="liveInOut"
            value={formData.liveInOut}
            onChange={handleChange}
            error={errors.liveInOut}
          />
        </div>
      </div>

      <SectionHeader title="Candidate Checks" />
      <div className="grid grid-cols-1 gap-y-2 gap-x-4 sm:grid-cols-6">
        <div className="sm:col-span-2">
          <FormSelect
            label="Willing to travel?"
            name="willingToTravel"
            value={formData.willingToTravel}
            onChange={handleChange}
          />
        </div>
        <div className="sm:col-span-2">
          <FormSelect
            label="Do you have a current DBS?"
            name="hasDbs"
            value={formData.hasDbs}
            onChange={handleChange}
          />
        </div>
        <div className="sm:col-span-2">
          <FormSelect
            label="Is your driving licence clean?"
            name="cleanLicence"
            value={formData.cleanLicence}
            onChange={handleChange}
          />
        </div>
        <div className="sm:col-span-2">
          <FormSelect
            label="Do you smoke/vape?"
            name="smokes"
            value={formData.smokes}
            onChange={handleChange}
          />
        </div>
        <div className="sm:col-span-2">
          <FormSelect
            label="Do you have dependants?"
            name="hasDependants"
            value={formData.hasDependants}
            onChange={handleChange}
          />
        </div>
        <div className="sm:col-span-2">
          <FormSelect
            label="Do you have a criminal record?"
            name="criminalRecord"
            value={formData.criminalRecord}
            onChange={handleChange}
          />
        </div>
        <div className="sm:col-span-2">
          <FormSelect
            label="Happy to work with pets?"
            name="happyWithPets"
            value={formData.happyWithPets}
            onChange={handleChange}
          />
        </div>
        <div className="sm:col-span-2">
          <FormSelect
            label="Do you have any pets?"
            name="hasPets"
            value={formData.hasPets}
            onChange={handleChange}
          />
        </div>
      </div>

      <SectionHeader title="Emergency Contact" />
      <div className="grid grid-cols-1 gap-y-2 gap-x-4 sm:grid-cols-6">
        <div className="sm:col-span-2">
          <FormInput
            label="Contact Name"
            name="emergencyContact.name"
            value={formData.emergencyContact?.name}
            onChange={handleChange}
            error={errors["emergencyContact.name"]}
          />
        </div>
        <div className="sm:col-span-2">
          <FormInput
            label="Contact Telephone"
            name="emergencyContact.telephone"
            value={formData.emergencyContact?.telephone}
            onChange={handleChange}
            error={errors["emergencyContact.telephone"]}
            type="tel"
          />
        </div>
        <div className="sm:col-span-2">
          <FormInput
            label="Relationship to Candidate"
            name="emergencyContact.relationship"
            value={formData.emergencyContact?.relationship}
            onChange={handleChange}
            error={errors["emergencyContact.relationship"]}
          />
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;
