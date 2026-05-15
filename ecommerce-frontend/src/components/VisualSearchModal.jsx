import React, { useState, useRef } from "react";
import { FiX, FiUploadCloud, FiSearch, FiCheck } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import "./VisualSearchModal.css";

const VisualSearchModal = ({ isOpen, onClose }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [preview, setPreview] = useState(null);
  const [matchFound, setMatchFound] = useState(false);
  const fileInputRef = useRef();

  const handleFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
      startScan();
    };
    reader.readAsDataURL(file);
  };

  const startScan = () => {
    setIsScanning(true);
    setMatchFound(false);
    
    // Simulate AI Scanning
    setTimeout(() => {
      setIsScanning(false);
      setMatchFound(true);
      
      // After a delay, "redirect" or show results
      setTimeout(() => {
        onClose();
        setPreview(null);
        setMatchFound(false);
      }, 2000);
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="vsearch-overlay">
        <motion.div 
          className="vsearch-modal"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
        >
          <button className="vsearch-close" onClick={onClose}><FiX /></button>
          
          <div className="vsearch-content">
            <div className="vsearch-header">
              <h2>Snap & Shop</h2>
              <p>Upload a photo to find matching products</p>
            </div>

            <div 
              className={`vsearch-dropzone ${isScanning ? "scanning" : ""} ${preview ? "has-preview" : ""}`}
              onClick={() => !isScanning && fileInputRef.current.click()}
            >
              {preview ? (
                <div className="preview-container">
                  <img src={preview} alt="Scan target" />
                  {isScanning && (
                    <motion.div 
                      className="scan-line"
                      animate={{ top: ["0%", "100%", "0%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  )}
                  {matchFound && (
                    <div className="match-overlay">
                      <FiCheck />
                      <span>Matches Found!</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="upload-prompt">
                  <FiUploadCloud className="upload-icon" />
                  <span>Drop image here or click to upload</span>
                  <span className="upload-hint">Supports JPG, PNG</span>
                </div>
              )}
            </div>

            <input 
              type="file" 
              hidden 
              ref={fileInputRef} 
              accept="image/*"
              onChange={(e) => handleFile(e.target.files[0])}
            />

            <div className="vsearch-features">
              <div className="vfeat">
                <FiSearch />
                <span>AI Powered</span>
              </div>
              <div className="vfeat">
                <FiCheck />
                <span>Instant Results</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default VisualSearchModal;
