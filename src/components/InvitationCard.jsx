import React from 'react';

const InvitationCard = ({ invitationData }) => {
  return (
    <div className="relative max-w-2xl mx-auto p-4 md:p-8 bg-gradient-to-br from-invitation-cream to-white rounded-2xl md:rounded-3xl shadow-2xl border-2 md:border-4 border-invitation-pink animate__animated animate__fadeIn animate__slower">
      {/* Decorative elements */}
      <div className="absolute top-4 left-4 w-8 h-8 border-2 border-invitation-gold rounded-full animate-spin"></div>
      <div className="absolute top-4 right-4 w-6 h-6 bg-invitation-gold rounded-full animate-pulse"></div>
      <div className="absolute bottom-4 left-4 w-6 h-6 border-2 border-invitation-pink rounded-full animate-bounce"></div>
      <div className="absolute bottom-4 right-4 w-8 h-8 border-2 border-invitation-gold rounded-full animate-pulse"></div>
      
      {/* Header */}
      <div className="text-center mb-6 md:mb-8">
        <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 animate__animated animate__fadeInDown animate__delay-1s" 
            style={{ fontFamily: 'Dancing Script, cursive' }}>
          🎓 Lá Thư Mời Tốt Nghiệp 🎓
        </h1>
        <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-invitation-pink to-invitation-gold mx-auto rounded-full animate__animated animate__zoomIn animate__delay-2s"></div>
      </div>

      {/* Content */}
      <div className="space-y-4 md:space-y-6 text-gray-700 animate__animated animate__fadeInUp animate__delay-3s">
        <div className="text-center">
          <p className="text-base md:text-lg mb-2">Kính gửi:</p>
          <p className="text-xl md:text-2xl font-semibold text-invitation-pink">{invitationData.recipientName}</p>
        </div>

        <div className="bg-white/50 rounded-xl md:rounded-2xl p-4 md:p-6 border-2 border-invitation-pink/30">
          <p className="text-base md:text-lg leading-relaxed mb-4">{invitationData.message}</p>
          
          <div className="space-y-3 text-left">
            <div className="flex items-start space-x-3">
              <span className="text-xl md:text-2xl mt-1">📅</span>
              <div className="flex-1">
                <p className="font-semibold text-sm md:text-base">Ngày:</p>
                <p className="text-invitation-gold font-medium text-sm md:text-base">{invitationData.graduationDate}</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <span className="text-xl md:text-2xl mt-1">🕐</span>
              <div className="flex-1">
                <p className="font-semibold text-sm md:text-base">Giờ:</p>
                <p className="text-invitation-gold font-medium text-sm md:text-base">{invitationData.ceremonyTime}</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <span className="text-xl md:text-2xl mt-1">📍</span>
              <div className="flex-1">
                <p className="font-semibold text-sm md:text-base">Địa điểm:</p>
                <p className="text-invitation-gold font-medium text-sm md:text-base">{invitationData.location}</p>
                <p className="text-xs md:text-sm text-gray-600 mt-1">{invitationData.address}</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <span className="text-xl md:text-2xl mt-1">👔</span>
              <div className="flex-1">
                <p className="font-semibold text-sm md:text-base">Trang phục:</p>
                <p className="text-invitation-gold font-medium text-sm md:text-base">{invitationData.dressCode}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-xs md:text-sm text-gray-600 mb-4">{invitationData.additionalInfo}</p>
          <div className="bg-gradient-to-r from-invitation-pink to-invitation-gold rounded-xl md:rounded-2xl p-3 md:p-4 text-white">
            <p className="font-semibold text-sm md:text-base">Liên hệ xác nhận tham dự:</p>
            <p className="text-xs md:text-sm mt-1 break-all">{invitationData.rsvpContact}</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-6 md:mt-8 animate__animated animate__fadeIn animate__delay-4s">
        <p className="text-base md:text-lg font-semibold text-gray-800 mb-2">Trân trọng kính mời,</p>
        <p className="text-lg md:text-xl font-bold text-invitation-pink" style={{ fontFamily: 'Dancing Script, cursive' }}>
          {invitationData.senderName}
        </p>
      </div>
    </div>
  );
};

export default InvitationCard;
