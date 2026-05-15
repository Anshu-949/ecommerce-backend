import React, { useState, useRef, useEffect } from "react";
import "./ThreeSixtyViewer.css";
import { FiMove } from "react-icons/fi";

const ThreeSixtyViewer = ({ image }) => {
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const currentRotation = useRef(0);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    startX.current = e.pageX;
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const delta = e.pageX - startX.current;
    const newRotation = currentRotation.current + delta * 0.5;
    setRotation(newRotation);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    currentRotation.current = rotation;
  };

  useEffect(() => {
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isDragging, rotation]);

  return (
    <div 
      className={`threesixty-container ${isDragging ? "dragging" : ""}`}
      onMouseDown={handleMouseDown}
    >
      <div className="threesixty-viewport">
        <div 
          className="threesixty-rotator"
          style={{ 
            transform: `rotateY(${rotation}deg)`,
            backgroundImage: `url(${image})`
          }}
        >
          <div className="rotator-overlay"></div>
        </div>
      </div>
      <div className="threesixty-controls">
        <FiMove />
        <span>Drag to rotate 360°</span>
      </div>
      <div className="threesixty-shadow"></div>
    </div>
  );
};

export default ThreeSixtyViewer;
