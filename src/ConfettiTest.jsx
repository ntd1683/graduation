import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { GraduationCap, Award, BookOpen, Star, Sparkles } from 'lucide-react';

// Color mapping
const colorMap = {
  'rose-500': '#f43f5e',
  'rose-600': '#e11d48',
  'amber-400': '#fbbf24',
  'amber-500': '#f59e0b',
  'amber-600': '#d97706',
  'blue-500': '#3b82f6',
  'blue-600': '#2563eb',
  'cyan-400': '#22d3ee',
  'purple-500': '#a855f7',
  'purple-600': '#9333ea',
  'violet-400': '#a78bfa',
  'emerald-500': '#10b981',
  'emerald-600': '#059669',
  'teal-400': '#2dd4bf',
  'yellow-400': '#facc15',
};

const getColorValue = (colorName) => {
  return colorMap[colorName] || '#f43f5e';
};

export default function ConfettiTest() {
  const [confetti, setConfetti] = useState([]);
  const [isActive, setIsActive] = useState(true);

  // Confetti effect
  useEffect(() => {
    if (!isActive) return;

    const colors = ['rose-500', 'amber-500', 'blue-500', 'purple-500', 'emerald-500'];

    const createConfetti = () => {
      const timestamp = Date.now();

      const newConfetti = Array.from({ length: 40 }, (_, i) => {
        const duration = 3 + Math.random() * 2; // 3-5 giây
        const delay = Math.random() * 0.5; // 0-0.5 giây
        
        return {
          id: `${timestamp}-${i}`,
          // Lưu phần trăm (0-100) thay vì pixel, sẽ tính toán khi render
          xPercent: Math.random() * 100, // Phần trăm từ 0-100%
          y: -10, // Bắt đầu từ trên cùng
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 4 + Math.random() * 6,
          duration: duration,
          delay: delay,
          rotation: Math.random() * 360,
        };
      });

      setConfetti(prev => {
        // Giới hạn tối đa 200 confetti để có nhiều confetti hơn
        const updated = [...prev, ...newConfetti];
        return updated.slice(-200);
      });

      // Xóa cả batch sau khi animation hoàn thành
      // Tính thời gian xóa dựa trên confetti có duration + delay lớn nhất
      const maxDuration = Math.max(...newConfetti.map(c => c.duration + c.delay));
      // Thêm buffer lớn (6 giây) để đảm bảo confetti có đủ thời gian rơi hết màn hình
      const removeTimeout = (maxDuration + 6) * 1000; // Tổng cộng khoảng 9-11 giây
      
      setTimeout(() => {
        setConfetti(prev => prev.filter(c => !c.id.startsWith(timestamp.toString())));
      }, removeTimeout);
    };

    // Tăng interval lên 2000ms để confetti có thời gian rơi hơn trước khi tạo batch mới
    const interval = setInterval(createConfetti, 4000);
    createConfetti();
    
    return () => clearInterval(interval);
  }, [isActive]);

  // FloatingIcon Component
  const FloatingIcon = ({ Icon, delay, duration, startX, startY }) => (
    <div
      className="absolute opacity-20"
      style={{
        left: `${startX}%`,
        top: `${startY}%`,
        animation: `float ${duration}s ease-in-out ${delay}s infinite`
      }}
    >
      <Icon className="w-6 h-6" style={{ color: getColorValue('rose-500') }} />
    </div>
  );

  // Confetti Component - Fixed position, đảm bảo rơi 100% màn hình
  const ConfettiPiece = React.memo(({ confetti }) => {
    // Dùng phần trăm trực tiếp - position: fixed với % sẽ tính theo viewport
    return (
      <div
        style={{
          position: 'fixed',
          left: `${confetti.xPercent}%`, // Dùng phần trăm trực tiếp - sẽ tính theo viewport width
          top: `${confetti.y}%`,
          width: `${confetti.size}px`,
          height: `${confetti.size}px`,
          background: getColorValue(confetti.color),
          animation: `confettiFall ${confetti.duration}s ease-in ${confetti.delay}s forwards`,
          transform: `rotate(${confetti.rotation}deg)`,
          borderRadius: '50%',
          willChange: 'transform, opacity',
          zIndex: 9999,
          pointerEvents: 'none',
          margin: 0,
          padding: 0,
          // Đảm bảo không ảnh hưởng layout khi bị xóa
          contain: 'layout style paint',
          isolation: 'isolate',
        }}
      />
    );
  });

  return (
    <>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(10px, -20px) rotate(5deg); }
          50% { transform: translate(-5px, -10px) rotate(-5deg); }
          75% { transform: translate(-15px, -25px) rotate(3deg); }
        }
        @keyframes confettiFall {
          0% { 
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% { 
            transform: translateY(calc(100vh + 200px)) rotate(720deg);
            opacity: 0;
          }
        }
        /* Đảm bảo body và html không bị giới hạn - QUAN TRỌNG */
        html, body {
          overflow: hidden !important; /* Ngăn tất cả scroll */
          width: 100% !important;
          max-width: 100% !important;
          height: 100vh !important; /* Giới hạn chiều cao */
          margin: 0 !important;
          padding: 0 !important;
          transform: none !important;
          scale: 1 !important;
          zoom: 1 !important;
        }
        #root {
          width: 100% !important;
          max-width: 100% !important;
          height: 100vh !important;
          margin: 0 !important;
          padding: 0 !important;
          transform: none !important;
          scale: 1 !important;
          overflow: hidden !important; /* Ngăn scroll */
        }
        .App {
          width: 100% !important;
          max-width: 100% !important;
          height: 100vh !important;
          margin: 0 !important;
          padding: 0 !important;
          transform: none !important;
          overflow: hidden !important; /* Ngăn scroll */
        }
      `}</style>

      {/* Background */}
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 relative overflow-hidden">
        
        {/* Floating Icons */}
        <FloatingIcon Icon={GraduationCap} delay={0} duration={6} startX={10} startY={20} />
        <FloatingIcon Icon={Award} delay={1} duration={7} startX={85} startY={15} />
        <FloatingIcon Icon={BookOpen} delay={2} duration={5} startX={15} startY={75} />
        <FloatingIcon Icon={GraduationCap} delay={1.5} duration={6.5} startX={80} startY={70} />
        <FloatingIcon Icon={Star} delay={0.5} duration={8} startX={50} startY={10} />
        <FloatingIcon Icon={Sparkles} delay={2.5} duration={6} startX={90} startY={50} />

        {/* Content */}
        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Confetti Test Page
            </h1>
            <p className="text-gray-600 mb-4">
              Confetti sẽ rơi trên 100% màn hình
            </p>
            <button
              onClick={() => setIsActive(!isActive)}
              className="px-6 py-3 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition-colors"
            >
              {isActive ? 'Dừng Confetti' : 'Bắt đầu Confetti'}
            </button>
            <div className="mt-4 text-sm text-gray-500">
              Số lượng confetti hiện tại: {confetti.length}
            </div>
            <div className="mt-2 text-xs text-gray-400">
              Viewport Width: {typeof window !== 'undefined' ? window.innerWidth : 'N/A'}px
            </div>
          </div>
        </div>
      </div>

      {/* Confetti - Render trực tiếp vào body qua Portal để đảm bảo 100% màn hình */}
      {typeof document !== 'undefined' && isActive && createPortal(
        <>
          {confetti.map((c) => (
            <ConfettiPiece key={c.id} confetti={c} />
          ))}
        </>,
        document.body
      )}
    </>
  );
}
