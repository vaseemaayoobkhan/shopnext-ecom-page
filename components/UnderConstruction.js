
import Link from "next/link";

export default function UnderConstruction({ title, description }) {
  return (
    <main className="under-construction-page">
      <div className="under-construction-card">
        <div className="construction-icon">
          <i className="bi bi-tools"></i>
        </div>

        <p className="construction-label">COMING SOON</p>

        <h1>{title}</h1>

        <p className="construction-description">
          {description}
        </p>

        <div className="construction-divider"></div>

        <p className="construction-note">
          We're working hard to bring you something amazing.
          Stay tuned!
        </p>

        <Link href="/" className="construction-home-btn">
          <i className="bi bi-house"></i> Back to Home
        </Link>
      </div>
    </main>
  );
}
