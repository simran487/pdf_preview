import React, { useState, useRef, useCallback, useMemo } from "react";

const PdfDropzone = () => {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  // Validate file
  const validateFile = (selectedFile) => {
    if (!selectedFile) return false;

    const fileName = selectedFile.name.toLowerCase();
    const isPdf =
      selectedFile.type === "application/pdf" ||
      selectedFile.type === "application/x-pdf" ||
      fileName.endsWith(".pdf");

    if (!isPdf) {
      setError("Please insert PDF files only.");
      return false;
    }

    if (selectedFile.size > 2 * 1024 * 1024) {
      setError("PDF size limit is maximum 2 MB.");
      return false;
    }

    setError("");
    return true;
  };

  const handleFile = (selectedFile) => {
    if (validateFile(selectedFile)) {
      setFile(selectedFile);
    }
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    handleFile(droppedFile);
  }, []);

  const handleDragOver = (e) => e.preventDefault();
  const handleDragEnter = () => setIsDragging(true);
  const handleDragLeave = () => setIsDragging(false);
  const handleClick = () => inputRef.current.click();
  const handleChange = (e) => handleFile(e.target.files[0]);

  // Memoize the PDF URL
  const pdfUrl = useMemo(() => {
    if (file) {
      return URL.createObjectURL(file);
    }
    return null;
  }, [file]);

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        PDF Drag & Drop Uploader
      </h1>

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onClick={handleClick}
        className={`w-96 h-32 border-4 border-dashed rounded-lg flex items-center justify-center text-gray-500 cursor-pointer bg-white transition
          ${isDragging ? "border-blue-500 animate-pulse" : "border-gray-400"}
        `}
      >
        {file ? (
          <span className="text-gray-700 font-semibold">{file.name}</span>
        ) : (
          <span className="text-gray-500 font-medium">
            Drag & Drop PDF here or click to select
          </span>
        )}
      </div>

      <input
        type="file"
        accept="application/pdf"
        ref={inputRef}
        className="hidden"
        onChange={handleChange}
      />

      {error && <p className="mt-4 text-red-500 font-semibold">{error}</p>}

      {/* PDF preview */}
      {pdfUrl && (
        <div className="mt-6 w-96 h-96 border border-gray-300 rounded overflow-hidden">
          <iframe
            src={pdfUrl}
            title="PDF Preview"
            width="100%"
            height="100%"
            className="border-0"
          />
        </div>
      )}
    </div>
  );
};

export default PdfDropzone;
