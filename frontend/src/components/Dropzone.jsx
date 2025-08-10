import { useDropzone } from "react-dropzone";
import { UploadIcon } from "./ui/UploadIcon";

const Dropzone = ({ onDrop }) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
        ".xlsx",
      ],
    },
    maxFiles: 1,
  });

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        1. Upload CV
      </h2>
      <div
        {...getRootProps()}
        className={`mt-1 flex justify-center px-6 py-10 border-2 ${
          isDragActive ? "border-indigo-500 bg-indigo-50" : "border-gray-300"
        } border-dashed rounded-md cursor-pointer transition-colors duration-200 ease-in-out`}
      >
        <div className="space-y-1 text-center">
          <UploadIcon />
          <p className="text-sm text-gray-600">
            {isDragActive
              ? "Drop the file here..."
              : "Drag & drop a CV file here, or click to select"}
          </p>
          <p className="text-xs text-gray-500">PDF, DOCX, or XLSX supported</p>
        </div>
        <input {...getInputProps()} className="sr-only" />
      </div>
    </div>
  );
};

export default Dropzone;
