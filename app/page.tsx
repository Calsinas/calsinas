import Image from "next/image";

export default function Home() {
  return (
    <div className="hero-container">
      {/* Left side - Hero Image */}
      <div className="hero-image-section">
        <Image 
          alt="hero-img" 
          src='/hero-img.jpeg' 
          className="w-full h-full object-cover"
          fill
          priority
        />
      </div>

      {/* Right side - Content */}
      <div className="content-section">
        {/* Top right label with GitHub link */}
        <a 
          href="https://github.com/calsinas" 
          target="_blank" 
          rel="noopener noreferrer"
          className="projects-link"
        >
          <p>PROJECTS</p>
        </a>

        {/* Main title - centered */}
        <div className="title-container">
          <div className="title-wrapper">
            <h1 className="main-title">
              CALSINAS
            </h1>
            <h1 className="main-title main-title-second">
              MAIN
            </h1>
          </div>
        </div>

        {/* Bottom section - 2 column layout: company info left, year right */}
        <div className="bottom-section">
          <div className="bottom-grid">
            {/* Left column: Company info */}
            <div className="company-info">
              <div className="logo-circle">
                <div className="logo-circle-inner">
                  <div className="logo-circle-dot"></div>
                </div>
              </div>
              <div>
                <p className="company-text">CALSINAS</p>
                <p className="company-text">SYSTEM CO</p>
              </div>
            </div>

            {/* Right column: Year in circle */}
            <div className="year-circle">
              <span className="year-text">2025</span>
            </div>
          </div>

          {/* Website URL - centered at bottom */}
          <div className="website-url">
            <p>www.calsinas.app</p>
          </div>
        </div>

      </div>
    </div>
  );
}
