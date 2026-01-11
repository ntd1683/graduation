import React, { useState, useEffect, useCallback, useMemo } from 'react';
import tem from '../assets/img/tem.png';

const EnvelopeEffect = React.memo(({ invitationData, onOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const handleOpen = useCallback(() => {
    if (isOpening || isOpen) return;
    
    setIsOpening(true);
    
    setTimeout(() => {
      setIsOpen(true);
      setShowContent(true);
      setIsOpening(false);
      if (onOpen) onOpen();
    }, 1200);
  }, [isOpening, isOpen, onOpen]);

  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div className={`relative transition-all duration-1000 ${isOpen ? 'transform scale-105 -translate-y-8' : ''}`}>
        <div className="relative">
          <div className={`absolute inset-0 z-20 transition-all duration-1200 ease-in-out transform ${
            isOpening ? 'scale-110 -translate-y-8 rotate-x-180' : ''
          } ${isOpen ? 'opacity-0' : 'opacity-100'}`}>
            <div className="relative bg-gradient-to-br to-white border-4 shadow-2xl from-invitation-cream border-invitation-pink" style={{ 
              width: '400px', 
              height: '280px',
              clipPath: 'polygon(0px 0, 100% 0, 100% 100%, 0 100%, 0px 85%)'
            }}>
              <div className="absolute top-0 left-0 z-10 w-full" style={{
                width: '400px',
                height: '140px',
                clipPath: 'polygon(50% 100%, 0 0, 100% 0)',
                background: 'linear-gradient(135deg, #FFB6C1 0%, #FF91A4 100%)',
                borderBottom: '4px solid #FF69B4'
              }}>
                {/* Giữ lại button cũ nhưng ẩn đi */}
                <div className="absolute top-1/2 left-1/2 opacity-0 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                  <button
                    onClick={handleOpen}
                    disabled={isOpening || isOpen}
                    className={`w-20 h-20 rounded-full font-bold text-white transition-all duration-300 transform ${
                      isOpening || isOpen 
                        ? 'bg-gray-400 cursor-not-allowed scale-90' 
                        : 'hover:from-red-600 hover:to-red-800 hover:scale-110 active:scale-95 shadow-red-500/50 hover:shadow-red-600/60'
                    }`}
                    style={{
                      fontSize: '18px',
                      fontWeight: 'bold',
                      textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                    }}
                  >
                  </button>
                </div>

                {!isOpening && !isOpen && (
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-yellow-300 rounded-full animate-pulse"
                        style={{
                          transform: `rotate(${i * 90}deg) translateX(40px)`,
                          animationDelay: `${i * 0.3}s`,
                          animationDuration: '2.5s'
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Đặt ảnh tem và text ở đáy tam giác, đè lên background bên ngoài */}
              <div
              className="absolute z-40 transform"
                style={{top: 'calc( 50% - 32px )', left: 'calc( 50% - 32px )'}}
              >
                {/* Ảnh tem */}
                <div className="mb-2 hover:scale-110">
                  <img
                    src={tem}
                    alt="tem"
                    className="object-contain w-16 h-16 transition-transform duration-300 cursor-pointer"
                    onClick={handleOpen}
                  />

                  <p
                    className="text-lg font-bold text-center text-white transition-colors duration-300 cursor-pointer hover:text-primary-200"
                    onClick={handleOpen}
                    style={{
                      textShadow: '2px 2px 4px rgba(0,0,0,0.7)',
                      fontSize: '18px'
                    }}
                  >
                    Mở Thư
                  </p>
                </div>
              </div>

              {isOpening && (
              <div className="absolute inset-0 z-30 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-3 h-3 bg-gradient-to-r from-yellow-300 to-yellow-500 rounded-full animate-ping"
                      style={{
                        transform: `rotate(${i * 60}deg) translateX(50px)`,
                        animationDelay: `${i * 0.15}s`,
                        animationDuration: '1.8s'
                      }}
                    />
                  ))}
                </div>

                <div className="absolute top-1/2 left-1/2 w-28 h-28 to-transparent rounded-full animate-ping transform -translate-x-1/2 -translate-y-1/2 bg-gradient-radial from-yellow-200/50" style={{
                  animationDuration: '1.2s'
                }}></div>
              </div>
            )}
            </div>
          </div>
        </div>
      </div>

      <div className={`transition-all duration-1000 transform ${
        showContent 
          ? 'opacity-100 scale-100 translate-y-0' 
          : 'opacity-0 scale-95 translate-y-12 pointer-events-none'
      }`}>
        {showContent && (
          <div className="mt-12 animate__animated animate__fadeInUp">
            <div className="p-8 mx-auto max-w-2xl rounded-2xl border-2 shadow-2xl backdrop-blur-sm bg-white/95 border-invitation-gold/50">
              <div className="space-y-6 text-center">
                <h2 className="text-3xl font-bold text-gray-800" style={{ fontFamily: 'Dancing Script, cursive' }}>
                  🎓 Thư Mời Tốt Nghiệp 🎓
                </h2>
                
                <div className="space-y-4 text-left">
                  <p className="text-lg leading-relaxed text-gray-700">{invitationData.message}</p>
                  
                  <div className="p-6 space-y-3 rounded-xl bg-invitation-cream/50">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">📅</span>
                      <div>
                        <span className="text-lg font-semibold">Ngày:</span>
                        <span className="ml-2 text-lg font-medium text-invitation-gold">{invitationData.graduationDate}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">🕐</span>
                      <div>
                        <span className="text-lg font-semibold">Giờ:</span>
                        <span className="ml-2 text-lg font-medium text-invitation-gold">{invitationData.ceremonyTime}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <span className="mt-1 text-2xl">📍</span>
                      <div>
                        <span className="text-lg font-semibold">Địa điểm:</span>
                        <div className="text-lg font-medium text-invitation-gold">{invitationData.location}</div>
                        <div className="mt-1 text-sm text-gray-600">{invitationData.address}</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="p-4 text-white bg-gradient-to-r rounded-xl from-invitation-pink to-invitation-gold">
                      <p className="text-lg font-semibold">Liên hệ xác nhận:</p>
                      <p className="mt-1 text-base">{invitationData.rsvpContact}</p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-6 text-center border-t border-invitation-pink/30">
                  <p className="text-lg text-gray-600">Trân trọng kính mời,</p>
                  <p className="mt-2 text-2xl font-bold text-invitation-pink" style={{ fontFamily: 'Dancing Script, cursive' }}>
                    {invitationData.senderName}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
});

export default EnvelopeEffect;
