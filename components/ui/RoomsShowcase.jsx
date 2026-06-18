import React from 'react';
import Image from 'next/image';
import './RoomsShowcase.css';

const RoomsShowcase = () => {
  return (
    <section className="rooms-showcase">
      <div className="showcase-header">
        <span className="showcase-subtitle">Luxury Accommodations</span>
        <h2 className="showcase-title">Rooms & Suites</h2>
        <p className="showcase-desc">
          Immerse yourself in our beautifully designed rustic cabins and suites. Each room is meticulously styled to offer comfort, luxury, and gorgeous vistas of Jim Corbett's forest views.
        </p>
      </div>

      {/* Overlapping Staggered Images Grid */}
      <div className="showcase-grid">
        
        {/* Left Side: Large Stone Fireplace Lounge */}
        <div className="grid-item item-large">
          <div className="image-wrapper">
            <Image 
              src="/assets/images/lobby_fireplace.png" 
              alt="Stone Fireplace Lounge" 
              width={700}
              height={500}
              className="showcase-img"
            />
            <div className="item-overlay">
              <span className="item-tag">Lounge Room</span>
              <h3 className="item-title">Fireplace Living Suite</h3>
            </div>
          </div>
        </div>

        {/* Right Side: Staggered vertical bedroom setups */}
        <div className="grid-right-col">
          
          {/* Right Top: Cabin Bedroom */}
          <div className="grid-item item-medium">
            <div className="image-wrapper">
              <Image 
                src="/assets/images/cabin_bedroom.png" 
                alt="Cozy Cabin Bedroom" 
                width={500}
                height={350}
                className="showcase-img"
              />
              <div className="item-overlay">
                <span className="item-tag">Cozy Luxury</span>
                <h3 className="item-title">Forest Cabin Bed</h3>
              </div>
            </div>
          </div>

          {/* Right Bottom: Deluxe Bedroom */}
          <div className="grid-item item-medium">
            <div className="image-wrapper">
              <Image 
                src="/assets/images/resort_room.png" 
                alt="Deluxe Suite Room" 
                width={500}
                height={350}
                className="showcase-img"
              />
              <div className="item-overlay">
                <span className="item-tag">Premium Suite</span>
                <h3 className="item-title">Deluxe Valley Suite</h3>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Buttons wrapper at the bottom */}
      <div className="showcase-actions">
        <button className="btn-outline">Learn More</button>
        <button className="btn-gold">Book Now</button>
      </div>
    </section>
  );
};

export default RoomsShowcase;
