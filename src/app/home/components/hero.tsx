"use client";

const HERO_VIDEO_SRC =
  "https://videos.pexels.com/video-files/33983094/14417074_2560_1440_60fps.mp4";

const Hero = () => {
  return (
    <div className="x-2 pd:mx-4 lg:px-10 pt-10 lg:pt-32">
      <div className="relative h-[60vh] lg:h-[90vh]  overflow-hidden ">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="https://res.cloudinary.com/djmddrfv2/video/upload/v1776867708/1776635758203726_mql5sn.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
};

export default Hero;
