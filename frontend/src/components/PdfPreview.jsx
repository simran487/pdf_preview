import React, { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

// Load PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const PdfPreview = ({ file }) => {
  const [numPages, setNumPages] = useState(null);

  const onDocumentLoadSuccess = ({ numPages }) => setNumPages(numPages);

  return (
    <div className="w-80 h-96 overflow-auto border border-gray-300 rounded p-2 bg-white">
      <Document
        file={file} // pass File object directly
        onLoadSuccess={onDocumentLoadSuccess}
        loading={<p className="text-center text-gray-500">Loading PDF...</p>}
        error={<p className="text-center text-red-500">Failed to load PDF.</p>}
      >
        {numPages &&
          Array.from({ length: numPages }, (_, index) => (
            <Page
              key={`page_${index + 1}`}
              pageNumber={index + 1}
              width={300} // fit inside preview box
              className="mb-2"
            />
          ))}
      </Document>
    </div>
  );
};

export default PdfPreview;
