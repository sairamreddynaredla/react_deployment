import React from "react";
import img1 from "../assets/images/jocker.jpg";
import img2 from "../assets/images/surya 1.jpg";
import img3 from "../assets/images/steak.jpg";
import img4 from "../assets/images/mrbean1.jpg"; 
import logo from "../assets/images/github.png"; 

export const MediaFiles = () => {
  return (
    <div>
      <p>Media Files Component</p>

      <img src={img1} alt="jocker" height={120} />
      <img src={img2} alt="surya" height={200} width={200} />
      <img src={img3} alt="steak" height={200} width={200} />
      <img src={img4} alt="mrbean" height={200} width={200} />
      <img src={logo} alt="github" height={200} width={200} />
      
      
    </div>
  );
};
