import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./BrandStoryHero.css";

const BrandStoryHero = () => {
  const { scrollYProgress } = useScroll();
  
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const textX = useTransform(scrollYProgress, [0, 0.2], [0, 100]);

  return (
    <section className="brand-story-container">
      <motion.div 
        className="brand-story-bg"
        style={{ scale, opacity }}
      >
        <div className="gradient-overlay"></div>
        <img 
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" 
          alt="Premium Experience" 
        />
      </motion.div>

      <div className="brand-story-content">
        <motion.div 
          className="brand-text-block"
          style={{ x: textX, y: y1 }}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="story-tag">EST. 2026</span>
          <h1 className="story-title">Crafting the Future of <span>Commerce</span></h1>
          <p className="story-subtitle">
            Experience a curated selection of world-class products, 
            driven by intelligence and designed for elegance.
          </p>
          <div className="story-stats">
            <div className="story-stat">
              <span className="stat-num">50K+</span>
              <span className="stat-txt">Happy Users</span>
            </div>
            <div className="story-stat">
              <span className="stat-num">24/7</span>
              <span className="stat-txt">AI Support</span>
            </div>
            <div className="story-stat">
              <span className="stat-num">100%</span>
              <span className="stat-txt">Genuine</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>Explore Collection</span>
      </motion.div>
    </section>
  );
};

export default BrandStoryHero;
