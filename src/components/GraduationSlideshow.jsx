import React, { useState, useEffect, useRef } from 'react';

const GraduationSlideshow = ({ slides = [] }) => {
  const slideHeight = 290; 
  const slideGap = 20; 
  const [containerHeight, setContainerHeight] = useState(0); 
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true); 
  const [modalOpen, setModalOpen] = useState(false); 
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const autoPlayRef = useRef(null);
  const containerRef = useRef(null);

  const handleNext = () => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const toggleAutoPlay = () => {
    setIsAutoPlay(!isAutoPlay);
  };

  const openModal = (slide) => {
    setModalContent(slide);
    setActiveImageIndex(0);
    setShowModal(true);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setTimeout(() => {
      setShowModal(false);
      setModalContent(null);
      setIsAutoPlay(true);
    }, 300);
  };

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? 1 : 0));
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? 1 : prev));
  };

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const height = window.innerHeight;
        setContainerHeight(height);
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => {
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);

  useEffect(() => {
    if (isAutoPlay) {
      autoPlayRef.current = setInterval(() => {
        handleNext();
      }, 3000);
    } else if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlay]);

  return (
    <div 
      ref={containerRef}
      className="relative z-[2] w-full h-screen flex items-center justify-evenly overflow-hidden"
    >
      <div
        className="flex flex-col transition-transform duration-500"
        style={{ 
          transform: `translateY(${(slides.length * (slideHeight + 16) + (slides.length - 1) * slideGap) / 2 - (activeIndex * ((slideHeight + 16) + slideGap) + (slideHeight + 16) / 2)}px)`,
          gap: `${slideGap}px`
        }}
      >
        {slides.map((slide, index) => {
          const distance = Math.abs(index - activeIndex);
          const scale = distance === 0 ? 110 : 90; 
          
          return (
            <div 
              key={index}
              className="transition-all duration-300 transform my-2"
              style={{ 
                transform: `scale(${scale / 100})`,
                opacity: distance === 0 ? 1 : 0.7,
                transformOrigin: "center center"
              }}
            >
              <div className="flex items-center justify-evenly w-full px-8">
                <div className="w-[45%] flex justify-end">
                  <img 
                    src={slide.images[0]} 
                    alt={`${slide.name} - NTS`} 
                    className="h-72 object-contain cursor-pointer"
                    onClick={() => openModal(slide)}
                    style={{ transformOrigin: "right center" }}
                  />
                </div>
                <div className="w-[45%] flex justify-start">
                  <img 
                    src={slide.images[1]} 
                    alt={`${slide.name} - Message`} 
                    className="h-72 object-contain cursor-pointer"
                    onClick={() => openModal(slide)}
                    style={{ transformOrigin: "right center" }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showModal && modalContent && (
        <div className={`pt-20 fixed inset-0 flex items-center justify-center z-[3000] bg-black bg-opacity-10 backdrop-blur-sm transition-opacity duration-300 ${modalOpen ? 'opacity-100' : 'opacity-0'}`}>
          <div className="bg-white rounded-xl max-w-4xl w-full mx-4 overflow-hidden shadow-2xl">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-gray-800">{modalContent.name}</h2>
                <button 
                  onClick={closeModal} 
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition-colors"
                >
                  閉じる
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="relative">
                <div className="flex justify-center items-center">
                  <img 
                    src={modalContent.images[activeImageIndex]} 
                    alt={`${modalContent.name} - ${activeImageIndex === 0 ? 'NTS' : 'Message'}`}
                    className="max-h-[60vh] object-contain"
                  />
                </div>
                <div className="flex justify-between mt-6">
                  <button 
                    onClick={prevImage}
                    className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    前の画像
                  </button>
                  <div className="text-gray-600">
                    {activeImageIndex === 0 ? 'NTS画像' : 'メッセージ画像'} ({activeImageIndex + 1}/2)
                  </div>
                  <button 
                    onClick={nextImage}
                    className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center"
                  >
                    次の画像
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
                <div className="flex justify-center space-x-2 mt-4">
                  <button 
                    onClick={() => setActiveImageIndex(0)}
                    className={`w-3 h-3 rounded-full ${activeImageIndex === 0 ? 'bg-blue-600' : 'bg-gray-300'}`}
                  ></button>
                  <button 
                    onClick={() => setActiveImageIndex(1)}
                    className={`w-3 h-3 rounded-full ${activeImageIndex === 1 ? 'bg-blue-600' : 'bg-gray-300'}`}
                  ></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

GraduationSlideshow.defaultProps = {
  slides: []
};

export default GraduationSlideshow;