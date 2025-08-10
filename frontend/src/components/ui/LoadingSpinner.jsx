export const LoadingSpinner = () => (
    <div className="flex flex-col items-center justify-center h-full p-10 bg-gray-50 rounded-lg">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-600"></div>
        <p className="mt-4 text-lg font-semibold text-indigo-700">AI is formatting the CV...</p>
        <p className="text-gray-500">Please wait, this may take a moment.</p>
    </div>
);