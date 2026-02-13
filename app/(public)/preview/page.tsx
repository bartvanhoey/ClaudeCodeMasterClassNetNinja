// preview page for newly created UI components

import { Skeleton } from "@/components/Skeleton"

export default function PreviewPage() {
  return (
    <div className="page-content">
      <h2>Preview</h2>

      <div className="skeleton-preview">
        <h3>Skeleton Component</h3>

        <div className="skeleton-card">
          <div className="skeleton-header">
            <Skeleton variant="circular" width="120px" height="120px" />
            <div className="skeleton-text">
              <Skeleton width="350px" height="32px" />
              <Skeleton width="280px" height="24px" />
            </div>
          </div>

          <Skeleton width="100%" height="60px" />
          <Skeleton width="100%" height="60px" />
          <Skeleton width="60%" height="40px" />
        </div>
      </div>
    </div>
  )
}
