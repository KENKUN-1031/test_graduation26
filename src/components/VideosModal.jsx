import { useState, useEffect } from 'react';

const VideosModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Handle opening the modal with animation
  const openModal = () => {
    setShowModal(true);
    setTimeout(() => {
      setModalOpen(true);
    }, 10);
  };

  // Handle closing the modal with animation
  const closeModal = () => {
    setModalOpen(false);
    setTimeout(() => {
      setShowModal(false);
    }, 300);
  };

  // Close modal on escape key
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape' && isOpen) {
        closeModal();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscKey);
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey);
    };
  }, [isOpen]);

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => {
          setIsOpen(true);
          openModal();
        }}
        className="absolute left-5 bottom-5 bg-[#E6DFD7] hover:bg-[#d8d0c8] text-gray-800 font-medium py-2 px-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2 z-[2]"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>みんなからの動画</span>
      </button>

      {/* Modal Overlay */}
      {showModal && (
        <div 
          className={`fixed inset-0 flex items-center justify-center z-[1001] bg-black bg-opacity-30 backdrop-blur-sm transition-opacity duration-300 ${modalOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={closeModal}
        >
          {/* Modal Content */}
          <div 
            className={`bg-white dark:bg-gray-800 rounded-xl max-w-4xl w-[90%] max-h-[90vh] overflow-hidden shadow-2xl transition-all duration-300 ${modalOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-6 border-b dark:border-gray-700 bg-[#E6DFD7] dark:bg-gray-800">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  みんなからの動画
                </h2>
                <button 
                  onClick={closeModal} 
                  className="bg-[#d8d0c8] hover:bg-[#cac2ba] dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white px-4 py-2 rounded-lg transition-colors flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  閉じる
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              <div className="max-w-3xl mx-auto">
                {/* Single Video */}
                <div className="bg-[#f8f5f1] dark:bg-gray-700 rounded-lg overflow-hidden shadow-md">
                  <div className="relative pt-[56.25%]">
                    <iframe
                      className="absolute top-0 left-0 w-full h-full"
                      src="https://www.youtube.com/embed/iUOUDxPvCKE"
                      title="YouTube video player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white">みんなからのメッセージ</h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">卒業おめでとう！</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VideosModal;
