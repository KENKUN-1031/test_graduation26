import React from 'react';
import GraduationSlideshow from '../../components/GraduationSlideshow';
import VideosModal from '@/components/VideosModal';
import { slides } from '@/data/tsubotsubo/slides';
import Link from 'next/link';

function TsubotsuboPage() {
  const imageStyle = {
    width: '100%',
    height: 'calc(100vh - 70px)',
    WebkitMaskImage: 'linear-gradient(to left, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0) 80%, rgb(255, 255, 255) 100%)',
    maskImage: 'linear-gradient(to left, rgba(255, 255, 255, 0) 0%, rgb(217, 217, 217) 100%)',
  };
  
  const buttonStyle = {
    fontFamily: 'ten-mincho',
    backgroundColor: '#F0F0F0',
    color: '#525252',
    letterSpacing: '0.15em',
    position: 'absolute',
    bottom: '10px',
    right: '30px',
    padding: '10px 40px',
    borderRadius: '5px',
    boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
    zIndex: "40"
  };

  const slidesStyle = {
    position: 'absolute',
    top: 0,
    right: 0,
    zIndex: 30,
  }

  return (
    <div className="h-[calc(100vh-70px)]">
      <div className="w-[50%] relative ">
        <img 
          src="/images/mentors/tsubotsubo.png" 
          alt="つぼつぼ" 
          className="w-full h-full object-cover" 
          style={imageStyle}
        />
      </div>
      <div className="w-[70%] h-full bg-[#e6dfd700] flex flex-col items-center justify-center relative overflow-visible"
        style = {slidesStyle}>
        <GraduationSlideshow slides={slides} />
      </div>
      <VideosModal />
      <Link href="/tsubotsubo/messageList">
        <div style={buttonStyle}>
          See All→
        </div>
      </Link>
    </div>
  );
}

export default TsubotsuboPage;
