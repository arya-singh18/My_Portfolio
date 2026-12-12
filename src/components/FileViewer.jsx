import { Eye, FileText, Image as ImageIcon, ExternalLink } from "lucide-react";

export default function FileViewer({ src, type = "pdf", label = "View document" }) {
  const isImage = type === "image";

  if (isImage) {
    return (
      <div className="asset-viewer">
        <a
          className="asset-image-link"
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${label} in a new tab`}
        >
          <img
            src={src}
            alt={label}
            loading="lazy"
            decoding="async"
          />
          <span className="asset-image-overlay">
            <Eye size={14} /> View image
          </span>
        </a>
        <div className="asset-caption">
          <span><ImageIcon size={14} /></span>
          {label}
          <span className="asset-ready">IMAGE</span>
        </div>
      </div>
    );
  }

  return (
    <div className="asset-viewer">
      <a
        className="asset-pdf-link"
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        type="application/pdf"
        aria-label={`Open ${label} in your browser PDF viewer`}
      >
        <span className="asset-pdf-icon"><FileText size={22} /></span>
        <span className="asset-pdf-copy">
          <strong>{label}</strong>
          <small>PDF DOCUMENT · OPEN IN BROWSER</small>
        </span>
        <ExternalLink className="asset-pdf-open" size={16} />
      </a>
      <div className="asset-caption">
        <span><FileText size={14} /></span>
        {label}
        <span className="asset-ready">VIEW ONLY</span>
      </div>
    </div>
  );
}
