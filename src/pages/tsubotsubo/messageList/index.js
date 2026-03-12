import React, { useState } from 'react';
import Link from 'next/link';
import fs from 'fs';
import path from 'path';

function TsubotsuboMessageList({ ntsImages, messageImages }) {
  const [selectedImage, setSelectedImage] = useState(null);
  
  const containerStyle = {
    padding: '20px',
    backgroundColor: '#e6dfd700',
    fontFamily: 'ten-mincho, Alial',
    color: '#525252',
    fontWeight: '400',
    minHeight: 'calc(100vh - 70px)',
  };
  
  const galleryStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '15px',
    justifyContent: 'center',
  };
  
  const imageCardStyle = {
    width: 'min(600px, 40%)',
    margin: '10px',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
    backgroundColor: '#FFFFFF',
    transition: 'transform 0.3s ease',
    cursor: 'pointer',
  };
  
  const imageStyle = {
    width: '100%',
    height: 'auto',
    objectFit: 'cover',
  };
  
  const buttonStyle = {
    fontFamily: 'ten-mincho, Arial, Helvetica, sans-serif',
    backgroundColor: '#F0F0F0',
    color: '#525252',
    letterSpacing: '0.15em',
    padding: '10px 40px',
    borderRadius: '5px',
    boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
    margin: '20px 0',
    display: 'inline-block',
  };
  
  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
    borderBottom: '1px solid #EBEBEB',
  };
  
  // 拡大表示用
  const modalStyle = {
    display: selectedImage ? 'flex' : 'none',
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(255,255,255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  };
  
  const modalImageStyle = {
    maxWidth: '90%',
    maxHeight: '90%',
    objectFit: 'contain',
  };
  
  const closeModalStyle = {
    position: 'absolute',
    top: '20px',
    right: '30px',
    color: 'white',
    fontSize: '30px',
    cursor: 'pointer',
  };

  const messageSectionStyle = {
    padding: '20px 0',
    margin: '30px 0',
  };
  
  const messageGridStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0px',
    justifyContent: 'center',
  };
  
  const messageImageStyle = {
    width: '200px',
    height: 'auto',
    objectFit: 'contain',
  };
  
  
  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 className="text-2xl font-bold">NTS from Mentors</h1>
        <Link href="/tsubotsubo">
          <div style={buttonStyle}>
            ← 戻る
          </div>
        </Link>
      </div>
      
      <div style={galleryStyle}>
        {ntsImages.map((imageSrc, index) => (
          <div 
            key={index} 
            style={imageCardStyle}
            onClick={() => setSelectedImage(imageSrc)}
            className="hover:transform hover:scale-105"
          >
            <img 
              src={imageSrc} 
              alt={`To kawasuke ${index + 1}`} 
              style={imageStyle}
            />
            <div className="p-3">
              <p className="text-gray-500">{imageSrc.split('/').pop()}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={messageSectionStyle}>
        <div style={messageGridStyle}>
          {messageImages.map((imageSrc, index) => (
            <img 
              key={index}
              src={imageSrc} 
              alt={`メッセージ ${index + 1}`} 
              style={messageImageStyle}
              onClick={() => setSelectedImage(imageSrc)}
              className="cursor-pointer"
            />
          ))}
        </div>
      </div>
      
      {/* 拡大画像表示用モーダル */}
      <div style={modalStyle} onClick={() => setSelectedImage(null)}>
        <span style={closeModalStyle}>&times;</span>
        {selectedImage && <img src={selectedImage} style={modalImageStyle} alt="拡大表示" />}
      </div>

    </div>
  );
}

export async function getStaticProps() {
    try {
        // NTS画像の取得
        const ntsDirectory = path.join(process.cwd(), 'public/images/tsubotsubo/nts');
        const ntsFilenames = fs.readdirSync(ntsDirectory);
        
        const ntsFiles = ntsFilenames.filter(file => 
          file.endsWith('.jpg') );
        
        // message画像の取得
        const messageDirectory = path.join(process.cwd(), 'public/images/tsubotsubo/messages');
        const messageFilenames = fs.readdirSync(messageDirectory);
        
        const messageFiles = messageFilenames.filter(file => 
          file.endsWith('.png') );
        
        return {
          props: {
            ntsImages: ntsFiles.map(filename => `/images/tsubotsubo/nts/${filename}`),
            messageImages: messageFiles.map(filename => `/images/tsubotsubo/messages/${filename}`)
          }
        };
      } catch (error) {
        console.error('Error reading directory:', error);
        return {
          props: {
            ntsImages: [],
            messageImages: []
          }
        };
      }
    }

export default TsubotsuboMessageList;