import React from "react";
const Hero = () => {
  return (
    <div className="container hero">
      <div className="hero-content">
        <h1>Your Feet Deserve the Best</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, minus
          blanditiis animi rem natus nulla?
        </p>
        <div className="hero-button">
          <button className="shop"> Shop Now</button>
          <button className="category"> Category</button>
        </div>
        <div className="hero-social">
          <p>Also Available on</p>
          <img src="/public/assets/amazon.png" className="brand-img"></img>
          <img
            src="/public/assets/flipkart-icon.webp"
            className="brand-img"
          ></img>
        </div>
      </div>
      <div className="hero-image">
        <img src="/public/assets/shoes.png"></img>
      </div>
    </div>
  );
};

export default Hero;
