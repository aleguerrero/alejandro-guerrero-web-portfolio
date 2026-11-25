"use client";
import { useState } from "react";
import { about } from "./../data/projects";

export default function About() {
  const [showImage, setShowImage] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  const images = ["./alebb.jpeg", "./ppf.jpg"];

  function handleHover(status: boolean) {
    setShowImage(status);
    if (status) {
      setImageIndex((currentIndex) => (currentIndex + 1) % images.length);
    }
  }

  return (
    <div className="page-container fixed inset-0 w-full h-dvh pt-30 flex justify-center items-center max-md:items-start max-md:overflow-y-auto max-md:pt-30 -z-1">
      <div className="w-8/9 flex flex-row max-md:flex-col gap-10">
        <div className="w-1/2 max-md:w-full flex flex-col justify-center ">
          <div>
            <h2
              className="font-bold cursor-crosshair"
              onMouseEnter={() => handleHover(true)}
              onMouseLeave={() => handleHover(false)}
            >
              BIO
            </h2>
            <div className="text-sm text-justify">{about.bio}</div>
          </div>
          <div>
            <h2 className="font-bold pt-10">CONTACT</h2>
            <div className="text-sm">
              <a href="mailto:alegue17@gmail.com">{about.email}</a>
            </div>
          </div>
          <div className="md:hidden flex flex-row flex-wrap gap-4 pt-10 pb-10">
            {images.map((src) => (
              <img key={src} className="w-full" src={src} alt="Alejandro Guerrero" />
            ))}
          </div>
        </div>
        <div className="w-1/2 max-md:hidden flex justify-center">
          {showImage && <img className="w-[500px]" src={images[imageIndex]}></img>}
        </div>
      </div>
    </div>
  );
}
