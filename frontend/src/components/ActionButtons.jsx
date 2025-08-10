const ActionButtons = ({
  onExportCv,
  onStartOver,
  onExportRegistration,
  isConfirmed,
}) => (
  <>
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-2xl font-semibold text-gray-800">
        Download Documents
      </h2>
      <button
        onClick={onStartOver}
        className="text-sm font-medium text-indigo-600 hover:text-indigo-500 transition-colors"
      >
        Start Over
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <button
        onClick={onExportCv}
        disabled={!isConfirmed}
        className="w-full inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        Export CV as PDF
      </button>
      <button
        onClick={onExportRegistration}
        disabled={!isConfirmed}
        className="w-full inline-flex justify-center py-3 px-6 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        Export Registration Form
      </button>
    </div>
    {!isConfirmed && (
      <p className="text-xs text-center text-red-600 mt-2">
        You must tick the confirmation box above to enable downloads.
      </p>
    )}
  </>
);

export default ActionButtons;
