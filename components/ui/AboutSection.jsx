import Image from 'next/image';
import './AboutSection.css';

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        
        {/* Left Content Column */}
        <div className="about-content">
          <span className="about-subtitle">Jungle Escape & Serenity</span>
          <h2 className="about-title">About Corbett Treat Resort</h2>
          <p className="about-text">
            Nestled in the heart of Jim Corbett National Park's lush landscape, Corbett Treat Resort offers an unparalleled blend of rustic luxury and natural beauty. Our retreat is designed to let you experience the wilderness without compromising on modern comfort.
          </p>
          <p className="about-text-secondary">
            Whether you are exploring the wild safari paths or relaxing by our cozy lounges, we provide a warm, hospitable sanctuary. Enjoy our custom curated wild tours, local adventure highlights, and gourmet dining experiences prepared by master chefs using organic garden produce.
          </p>
          
          {/* <div className="about-signature-wrapper">
            <span className="signature-text">The Treat Family</span>
            <span className="signature-title">General Managers</span>
          </div> */}
        </div>

        {/* Right Image Column */}
        <div className="about-media-wrapper">
          <div className="main-image-container">
            <Image 
              src="/assets/images/welcome.jpg" 
              alt="Resort Lounge and Fireplace" 
              width={600} 
              height={450} 
              className="about-main-image"
            />
            
            {/* Elegant stamp overlay */}
            {/* <div className="gold-stamp">
              <div className="stamp-inner">
                <span className="stamp-year">ESTD</span>
                <span className="stamp-letter">T</span>
                <span className="stamp-year">2016</span>
              </div>
            </div> */}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
