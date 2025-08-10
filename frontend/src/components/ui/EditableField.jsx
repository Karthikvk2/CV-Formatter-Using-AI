export const EditableField = ({
  value,
  path,
  onUpdate,
  isTextArea = false,
}) => {
  const handleBlur = (e) => {
    if (e.target.innerText !== value) {
      onUpdate(path, e.target.innerText);
    }
  };

  const commonClasses =
    "px-1 py-0.5 hover:bg-indigo-100 focus:bg-indigo-100 rounded-md outline-none focus:ring-2 focus:ring-indigo-400 transition-colors";

  const Tag = isTextArea ? "p" : "span";

  return (
    <Tag
      contentEditable
      suppressContentEditableWarning
      onBlur={handleBlur}
      className={`${commonClasses} ${
        isTextArea ? "mt-1 text-gray-700 whitespace-pre-wrap" : ""
      }`}
      dangerouslySetInnerHTML={{ __html: value }}
    />
  );
};
