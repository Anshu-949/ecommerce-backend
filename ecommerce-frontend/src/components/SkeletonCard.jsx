import "./SkeletonCard.css";

const SkeletonCard = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image"></div>
      <div className="skeleton-content">
        <div className="skeleton-line title-line"></div>
        <div className="skeleton-line price-line"></div>
        <div className="skeleton-line category-line"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
