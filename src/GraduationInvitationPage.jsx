import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Heart, Sparkles, Star, GraduationCap, Award, BookOpen, X, Monitor } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';
import graduationConfig from './data/graduation-config.json';
import SEO from './components/SEO';

// Import tất cả ảnh từ avt_1 và avt_2 một cách động
// Sử dụng import.meta.glob với eager: true để import ngay lập tức
// Vite sẽ trả về object với key là đường dẫn file và value là URL string của ảnh đã được xử lý
const avt1Images = import.meta.glob('./assets/img/avt_1/*.png', { eager: true });
const avt2Images = import.meta.glob('./assets/img/avt_2/*.png', { eager: true });
const avt3Images = import.meta.glob('./assets/img/avt_3/*.png', { eager: true });

// Import webp images nếu có
const avt1WebpImages = import.meta.glob('./assets/img/avt_1/*.webp', { eager: true });
const avt2WebpImages = import.meta.glob('./assets/img/avt_2/*.webp', { eager: true });
const avt3WebpImages = import.meta.glob('./assets/img/avt_3/*.webp', { eager: true });

// Tạo mapping object từ các ảnh đã import
const createImageMap = () => {
  const map = {};
  const webpMap = {};

  // Thêm các ảnh từ avt_1
  Object.keys(avt1Images).forEach((path) => {
    // Chuyển đổi từ './assets/img/avt_1/11.png' thành '/src/assets/img/avt_1/11.png'
    const normalizedPath = path.replace('./assets/img/', '/src/assets/img/');
    // Vite trả về URL string hoặc module object, cần xử lý cả hai trường hợp
    const imageValue = avt1Images[path];
    map[normalizedPath] = typeof imageValue === 'string' 
      ? imageValue 
      : (imageValue?.default || imageValue);
  });

  // Thêm các ảnh từ avt_2
  Object.keys(avt2Images).forEach((path) => {
    // Chuyển đổi từ './assets/img/avt_2/11.png' thành '/src/assets/img/avt_2/11.png'
    const normalizedPath = path.replace('./assets/img/', '/src/assets/img/');
    // Vite trả về URL string hoặc module object, cần xử lý cả hai trường hợp
    const imageValue = avt2Images[path];
    map[normalizedPath] = typeof imageValue === 'string' 
      ? imageValue 
      : (imageValue?.default || imageValue);
  });

    // Thêm các ảnh từ avt_2
    Object.keys(avt3Images).forEach((path) => {
      // Chuyển đổi từ './assets/img/avt_3/11.png' thành '/src/assets/img/avt_3/11.png'
      const normalizedPath = path.replace('./assets/img/', '/src/assets/img/');
      // Vite trả về URL string hoặc module object, cần xử lý cả hai trường hợp
      const imageValue = avt3Images[path];
      map[normalizedPath] = typeof imageValue === 'string' 
        ? imageValue 
        : (imageValue?.default || imageValue);
    });

  // Thêm webp images từ avt_1
  Object.keys(avt1WebpImages).forEach((path) => {
    const normalizedPath = path.replace('./assets/img/', '/src/assets/img/');
    const imageValue = avt1WebpImages[path];
    const webpUrl = typeof imageValue === 'string' 
      ? imageValue 
      : (imageValue?.default || imageValue);
    
    // Tạo key từ webp path (ví dụ: /src/assets/img/avt_1/11.webp -> /src/assets/img/avt_1/11.png)
    const originalPath = normalizedPath.replace('.webp', '.png');
    webpMap[originalPath] = webpUrl;
  });

  // Thêm webp images từ avt_2
  Object.keys(avt2WebpImages).forEach((path) => {
    const normalizedPath = path.replace('./assets/img/', '/src/assets/img/');
    const imageValue = avt2WebpImages[path];
    const webpUrl = typeof imageValue === 'string' 
      ? imageValue 
      : (imageValue?.default || imageValue);
    
    // Tạo key từ webp path
    const originalPath = normalizedPath.replace('.webp', '.png');
    webpMap[originalPath] = webpUrl;
  });

  Object.keys(avt3WebpImages).forEach((path) => {
    const normalizedPath = path.replace('./assets/img/', '/src/assets/img/');
    const imageValue = avt3WebpImages[path];
    const webpUrl = typeof imageValue === 'string' 
      ? imageValue 
      : (imageValue?.default || imageValue);
    
    // Tạo key từ webp path
    const originalPath = normalizedPath.replace('.webp', '.png');
    webpMap[originalPath] = webpUrl;
  });

  return { original: map, webp: webpMap };
};

// Image mapping - được tạo một lần khi module được load
const imageMaps = createImageMap();
const imageMap = imageMaps.original;
const webpMap = imageMaps.webp;

// Helper function để lấy ảnh webp nếu có, fallback về ảnh gốc
const getOptimizedImage = (originalSrc) => {
  // Kiểm tra xem có webp version không
  if (webpMap[originalSrc]) {
    return webpMap[originalSrc];
  }
  // Fallback về ảnh gốc
  return imageMap[originalSrc] || originalSrc;
};

// Color mapping for Tailwind classes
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
  'indigo-400': '#6366f1',
};

export default function GraduationInvitationPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [confetti, setConfetti] = useState([]);
  const [config, setConfig] = useState(null);
  const [personName, setPersonName] = useState('default');
  const [showDesktopRecommendation, setShowDesktopRecommendation] = useState(false);
  const galleryRef = useRef(null);
  const imagesRef = useRef(null);

  // Load config from URL pathname (tên người)
  useEffect(() => {
    // Lấy pathname, ví dụ: "/dung" -> "dung", "/anh" -> "anh", "/" -> "default"
    const pathname = window.location.pathname;
    const name = pathname === '/' || pathname === '' 
      ? 'default' 
      : pathname.replace(/^\//, '').toLowerCase(); // Bỏ dấu "/" đầu tiên và chuyển thành lowercase
    
    setPersonName(name);
    const selectedConfig = graduationConfig[name] || graduationConfig.default;
    setConfig(selectedConfig);
  }, []);

  // Detect mobile device và hiển thị thông báo khuyến nghị dùng desktop
  useEffect(() => {
    // ĐỂ TEST: Luôn hiển thị modal (comment lại khi xong)
    setShowDesktopRecommendation(true);
    return;
    
    // Code gốc (uncomment khi xong test):
    // // Kiểm tra xem đã đóng modal này chưa (lưu trong localStorage)
    // const hasSeenRecommendation = localStorage.getItem('desktop-recommendation-seen');
    // 
    // // Kiểm tra nếu là mobile/tablet (width < 1024px)
    // const isMobile = window.innerWidth < 1024;
    // 
    // // Hiển thị modal nếu là mobile và chưa từng đóng
    // console.log('Mobile check:', {
    //   isMobile,
    //   hasSeenRecommendation,
    //   shouldShow: isMobile && !hasSeenRecommendation,
    //   windowWidth: window.innerWidth,
    //   showDesktopRecommendation
    // });
    // 
    // if (isMobile && !hasSeenRecommendation) {
    //   // Delay một chút để trang load xong
    //   const timer = setTimeout(() => {
    //     console.log('Setting showDesktopRecommendation to true');
    //     setShowDesktopRecommendation(true);
    //   }, 500);
    //   
    //   return () => clearTimeout(timer);
    // }
  }, []);

  // Confetti effect for graduation
  useEffect(() => {
    if (!isOpen || !config) return;

    const createConfetti = () => {
      const timestamp = Date.now();
      const colors = [
        config.theme.primaryColor,
        config.theme.secondaryColor,
        config.theme.accentColor,
      ];

      // Tạo confetti phân bố đều trên toàn bộ 0-100% màn hình
      const newConfetti = Array.from({ length: 40 }, (_, i) => {
        const duration = 3 + Math.random() * 2; // 3-5 giây
        const delay = Math.random() * 0.5; // 0-0.5 giây
        
        return {
          id: `${timestamp}-${i}`,
          // Lưu phần trăm (0-100) thay vì pixel, sẽ tính toán khi render
          xPercent: Math.random() * 100, // Phần trăm từ 0-100%
          y: -10, // Bắt đầu từ trên cùng (ngoài viewport)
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

    // Tăng interval lên 4000ms để confetti có thời gian rơi hơn trước khi tạo batch mới
    const interval = setInterval(createConfetti, 4000);
    createConfetti();
    return () => clearInterval(interval);
  }, [isOpen, config]);

  // Đảm bảo confetti rơi trên 100% màn hình - clear confetti cũ khi resize
  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') return;

    const handleResize = () => {
      // Clear confetti cũ để tạo lại với viewport width mới
      setConfetti([]);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen]);

  // Preload ảnh đầu tiên để tối ưu hiển thị trên mobile
  useEffect(() => {
    if (!config || !config.images || config.images.length === 0) return;

    const firstImage = config.images[0];
    const firstImageSrc = imageMap[firstImage.src] || firstImage.src;
    const firstImageWebp = webpMap[firstImage.src];

    // Preload webp nếu có, nếu không thì preload ảnh gốc
    const imageToPreload = firstImageWebp || firstImageSrc;
    
    if (imageToPreload) {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = imageToPreload;
      if (firstImageWebp) {
        link.type = 'image/webp';
      }
      document.head.appendChild(link);

      // Preload ảnh gốc nếu có webp (để fallback)
      if (firstImageWebp && firstImageSrc !== firstImageWebp) {
        const fallbackLink = document.createElement('link');
        fallbackLink.rel = 'preload';
        fallbackLink.as = 'image';
        fallbackLink.href = firstImageSrc;
        document.head.appendChild(fallbackLink);
      }

      return () => {
        // Cleanup khi component unmount
        const links = document.querySelectorAll(`link[href="${imageToPreload}"]`);
        links.forEach(l => l.remove());
        if (firstImageWebp && firstImageSrc !== firstImageWebp) {
          const fallbackLinks = document.querySelectorAll(`link[href="${firstImageSrc}"]`);
          fallbackLinks.forEach(l => l.remove());
        }
      };
    }
  }, [config]);


  if (!config) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải...</p>
        </div>
      </div>
    );
  }

  const theme = config.theme;
  const content = config.content;
  const images = config.images.map(img => {
    const originalSrc = imageMap[img.src] || img.src;
    return {
      ...img,
      src: originalSrc,
      webpSrc: getOptimizedImage(img.src),
      isWebp: !!webpMap[img.src],
    };
  });

  const getColorValue = (colorName) => {
    return colorMap[colorName] || '#f43f5e';
  };

  const smoothScrollTo = (element, offset = 0) => {
    if (!element) return;
    
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - offset;

    const startPosition = window.pageYOffset;
    const distance = offsetPosition - startPosition;
    const duration = 1000; // 1 giây
    let start = null;

    const easeInOutCubic = (t) => {
      return t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    const animation = (currentTime) => {
      if (start === null) start = currentTime;
      const timeElapsed = currentTime - start;
      const progress = Math.min(timeElapsed / duration, 1);
      const ease = easeInOutCubic(progress);

      window.scrollTo(0, startPosition + distance * ease);

      if (progress < 1) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  };

  const scrollToGallery = () => {
    if (galleryRef.current) {
      smoothScrollTo(galleryRef.current, 80); // Offset 80px từ top
    }
  };

  const scrollToImages = () => {
    if (imagesRef.current) {
      smoothScrollTo(imagesRef.current, 100); // Offset 100px từ top
    }
  };

  const FloatingIcon = ({ Icon, delay, duration, startX, startY }) => (
    <div
      className="absolute opacity-20"
      style={{
        left: `${startX}%`,
        top: `${startY}%`,
        animation: `float ${duration}s ease-in-out ${delay}s infinite`
      }}
    >
      <Icon className="w-6 h-6" style={{ color: getColorValue(theme.primaryColor) }} />
    </div>
  );

  // Confetti Component - Fixed position, đảm bảo rơi trên 100% màn hình
  const ConfettiPiece = React.memo(({ confetti }) => {
    // Dùng phần trăm trực tiếp - position: fixed với % sẽ tính theo viewport
    return (
      <div
        style={{
          position: 'absolute', // Đổi sang absolute để bị clip bởi container
          left: `${confetti.xPercent}%`, // Dùng phần trăm trực tiếp - sẽ tính theo viewport width
          top: `${confetti.y}%`,
          width: `${confetti.size}px`,
          height: `${confetti.size}px`,
          background: getColorValue(confetti.color),
          animation: `confettiFall ${confetti.duration}s ease-in ${confetti.delay}s forwards`,
          transform: `rotate(${confetti.rotation}deg)`,
          borderRadius: '50%',
          willChange: 'transform, opacity',
          zIndex: 9,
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

  // Hàm đóng modal và lưu vào localStorage
  const handleCloseRecommendation = () => {
    setShowDesktopRecommendation(false);
    localStorage.setItem('desktop-recommendation-seen', 'true');
  };

  // Component Modal - tách ra để dùng ở nhiều nơi
  const DesktopRecommendationModal = () => {
    if (!showDesktopRecommendation) return null;
    
    return (
      <div 
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(4px)',
          animation: 'fadeIn 0.3s ease-out',
        }}
        onClick={handleCloseRecommendation}
      >
        <div 
          className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 md:p-8 transform transition-all"
          style={{
            animation: 'slideUp 0.4s ease-out',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Nút đóng */}
          <button
            onClick={handleCloseRecommendation}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
            aria-label="Đóng"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>

          {/* Icon Monitor */}
          <div className="flex justify-center mb-4">
            <div 
              className="p-4 rounded-full"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              }}
            >
              <Monitor className="w-12 h-12 text-white" />
            </div>
          </div>

          {/* Tiêu đề */}
          <h3 className="text-2xl font-bold text-center mb-3 text-gray-800">
            Trải nghiệm tốt nhất trên Desktop
          </h3>

          {/* Nội dung */}
          <p className="text-gray-600 text-center mb-6 leading-relaxed">
            Để có trải nghiệm tốt nhất với thiệp mời tốt nghiệp này, chúng tôi khuyến nghị bạn sử dụng trên máy tính để bàn (desktop) hoặc laptop.
            Vẫn coi được trên mobile nhưng có thể sẽ không đẹp như trên desktop.
          </p>

          {/* Nút xác nhận */}
          <button
            onClick={handleCloseRecommendation}
            className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all duration-200 hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
          >
            Tôi hiểu rồi
          </button>
        </div>
      </div>
    );
  };

  if (!isOpen) {
    return (
      <>
        <SEO config={config} personName={personName} processedImages={images} />
        <DesktopRecommendationModal />
        <div className={`min-h-screen bg-gradient-to-br ${theme.background.from} ${theme.background.via} ${theme.background.to} flex items-center justify-center overflow-hidden relative`}>
          <style>{`
            @keyframes float {
              0%, 100% { transform: translate(0, 0) rotate(0deg); }
              25% { transform: translate(10px, -20px) rotate(5deg); }
              50% { transform: translate(-5px, -10px) rotate(-5deg); }
              75% { transform: translate(-15px, -25px) rotate(3deg); }
            }
            @keyframes pulse-soft {
              0%, 100% { transform: scale(1); }
              50% { transform: scale(1.05); }
            }
            @keyframes envelopeGlow {
              0%, 100% { box-shadow: 0 0 20px rgba(0, 0, 0, 0.1); }
              50% { box-shadow: 0 0 40px rgba(0, 0, 0, 0.2); }
            }
            @keyframes fadeIn {
              from {
                opacity: 0;
              }
              to {
                opacity: 1;
              }
            }
            @keyframes slideUp {
              from {
                opacity: 0;
                transform: translateY(20px) scale(0.95);
              }
              to {
                opacity: 1;
                transform: translateY(0) scale(1);
              }
            }
          `}</style>

          <FloatingIcon Icon={GraduationCap} delay={0} duration={6} startX={10} startY={20} />
          <FloatingIcon Icon={Award} delay={1} duration={7} startX={85} startY={15} />
          <FloatingIcon Icon={BookOpen} delay={2} duration={5} startX={15} startY={75} />
          <FloatingIcon Icon={GraduationCap} delay={1.5} duration={6.5} startX={80} startY={70} />
          <FloatingIcon Icon={Star} delay={0.5} duration={8} startX={50} startY={10} />
          <FloatingIcon Icon={Award} delay={2.5} duration={6} startX={90} startY={50} />

          <button
            onClick={() => setIsOpen(true)}
            className="relative group cursor-pointer"
            style={{ animation: 'pulse-soft 2s ease-in-out infinite' }}
          >
            <div className="relative w-80 h-56 transition-transform duration-300 group-hover:scale-110">
              {/* Phong bì nền */}
              <div className={`absolute inset-0 bg-gradient-to-br ${theme.envelope.from} ${theme.envelope.to} shadow-2xl transform -rotate-1 group-hover:rotate-0 transition-transform duration-300 rounded-b-lg`} style={{ animation: 'envelopeGlow 3s ease-in-out infinite' }}></div>

              {/* Thân phong bì chính */}
              <div 
                className={`absolute inset-0 bg-gradient-to-br ${theme.envelopeInner.from} ${theme.envelopeInner.to} shadow-xl transform rotate-0.5 group-hover:rotate-0 transition-all duration-300 border-2 rounded-b-lg overflow-hidden`}
                style={{ borderColor: getColorValue(theme.primaryColor) }}
              >
                {/* Tam giác nắp phong bì */}
                <div
                  className="absolute top-0 left-0 w-0 h-0 border-l-[160px] border-l-transparent transition-all duration-300 group-hover:opacity-80"
                  style={{
                    borderRight: '160px solid transparent',
                    borderTop: `80px solid ${getColorValue(theme.primaryColor)}`,
                  }}
                />

                {/* Đường viền giữa của nắp */}
                <div className="absolute top-0 left-0 right-0 h-20 overflow-hidden">
                  <div
                    className="absolute top-0 left-1/2 transform -translate-x-1/2 w-0 h-0"
                    style={{
                      borderLeft: '160px solid transparent',
                      borderRight: '160px solid transparent',
                      borderTop: '80px solid rgba(0, 0, 0, 0.1)',
                    }}
                  />
                </div>

                {/* Nội dung bên trong */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 pt-12">
                  <GraduationCap className="w-16 h-16 mb-3" style={{ color: getColorValue(theme.primaryColor) }} />
                  <p className="text-2xl font-bold text-gray-800 mb-2">Lời Mời Tốt Nghiệp</p>
                  <p className="text-sm text-gray-600">Nhấn để mở phong bì</p>
                </div>

                {/* Tem thư */}
                <div 
                  className="absolute top-2 right-2 w-16 h-20 bg-white border-2 border-dashed flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-md"
                  style={{ borderColor: getColorValue(theme.primaryColor) }}
                >
                  <Award className="w-8 h-8" style={{ color: getColorValue(theme.primaryColor) }} />
                </div>
              </div>
            </div>
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <SEO config={config} personName={personName} processedImages={images} />
      <DesktopRecommendationModal />

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes envelope-open {
          0% { transform: scale(1) rotateX(0deg); opacity: 1; }
          50% { transform: scale(1.1) rotateX(10deg); opacity: 0.8; }
          100% { transform: scale(15) rotateX(90deg); opacity: 0; }
        }
        @keyframes envelope-open-mobile {
          0% { 
            transform: translate(-50%, -50%) scale(1) rotateX(0deg); 
            opacity: 1; 
          }
          50% { 
            transform: translate(-50%, -50%) scale(1.1) rotateX(10deg); 
            opacity: 0.8; 
          }
          100% { 
            transform: translate(-50%, -50%) scale(15) rotateX(90deg); 
            opacity: 0; 
          }
        }
        @media (max-width: 1023px) {
          .envelope-animation-mobile {
            top: 25% !important;
            left: 50% !important;
          }
        }
        @keyframes content-appear {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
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
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes imageScrollUp {
          0% {
            opacity: 0;
            transform: translateY(calc(100vh + 50%));
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translateY(calc(-100vh - 50%));
          }
        }
        @keyframes buttonPulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 6px 25px rgba(0, 0, 0, 0.3);
          }
        }
        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }
        .envelope-animation {
          animation: envelope-open 1s ease-out forwards;
        }
        .envelope-animation-mobile {
          animation: envelope-open-mobile 1s ease-out forwards;
        }
        .content-animation {
          animation: content-appear 0.8s ease-out 0.6s forwards;
          opacity: 0;
        }
        .swiper {
          padding-bottom: 40px !important;
        }
        .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.7) !important;
        }
        .swiper-pagination-bullet-active {
          background: white !important;
        }
        .fade-in-up {
          animation: slideInUp 0.6s ease-out forwards;
        }
        /* Đảm bảo body và html không bị giới hạn - QUAN TRỌNG cho confetti 100% */
        html, body {
          overflow-x: hidden !important;
          width: 100% !important;
          max-width: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
          transform: none !important;
          scale: 1 !important;
          box-sizing: border-box !important;
        }
        /* Ngăn scroll từ confetti - QUAN TRỌNG */
        .confetti-container {
          overflow: hidden !important;
          max-height: 100vh !important;
          clip: rect(0, 100vw, 100vh, 0) !important;
          clip-path: inset(0) !important;
        }
        /* Đảm bảo body không scroll khi confetti rơi */
        body {
          overflow-y: auto !important; /* Cho phép scroll content nhưng ngăn scroll từ confetti */
        }
        /* Ngăn scroll từ bất kỳ element nào có position fixed */
        [style*="position: fixed"][style*="z-index: 9999"] {
          overflow: hidden !important;
          max-height: 100vh !important;
        }
        /* Đảm bảo #root không bị giới hạn */
        #root {
          width: 100% !important;
          max-width: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
          transform: none !important;
          scale: 1 !important;
          box-sizing: border-box !important;
        }
        /* Đảm bảo App container không bị giới hạn */
        .App {
          width: 100% !important;
          max-width: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
          box-sizing: border-box !important;
        }
      `}</style>

      {/* Confetti - Dùng Portal để render trực tiếp vào body, đảm bảo 100% màn hình */}
      {typeof document !== 'undefined' && isOpen && createPortal(
        <div 
          className="confetti-container"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100vw',
            height: '100vh',
            maxHeight: '100vh',
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: 9,
            clip: 'rect(0, 100vw, 100vh, 0)',
            clipPath: 'inset(0)',
          }}
        >
          {confetti.map((c) => (
            <ConfettiPiece key={c.id} confetti={c} />
          ))}
        </div>,
        document.body
      )}

      {/* Desktop View */}
      <div className={`hidden lg:block min-h-screen bg-gradient-to-br ${theme.background.from} ${theme.background.via} ${theme.background.to} relative overflow-hidden`}>
        <div className="envelope-animation fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
          <div className={`w-64 h-48 bg-white rounded-lg shadow-2xl border-2 border-${theme.primaryColor}`}></div>
        </div>

        <FloatingIcon Icon={GraduationCap} delay={0} duration={6} startX={10} startY={20} />
        <FloatingIcon Icon={Award} delay={1} duration={7} startX={85} startY={15} />
        <FloatingIcon Icon={BookOpen} delay={2} duration={5} startX={15} startY={75} />
        <FloatingIcon Icon={Star} delay={1.5} duration={6.5} startX={80} startY={70} />
        <FloatingIcon Icon={Sparkles} delay={0.5} duration={8} startX={50} startY={10} />

        <div
          className="content-animation h-screen overflow-visible relative"
        >
          <div className="relative min-h-[200vh]">
            <div className="sticky top-0 h-screen flex items-center justify-center pointer-events-none">
              <div className="w-full max-w-2xl mx-auto px-8 pointer-events-auto py-8">
                <div 
                  className="bg-white/95 backdrop-blur rounded-2xl shadow-2xl border border-pink-100 fade-in-up flex flex-col"
                  style={{ maxHeight: '85vh', height: 'auto', minHeight: '80vh' }}
                >
                  {/* Header - Cố định, không scroll */}
                  <div className="flex-shrink-0 px-8 md:px-12 pt-6 md:pt-6 pb-6 border-b border-gray-200">
                    <div className="flex items-center justify-center mb-4">
                      <GraduationCap className="w-8 h-8" style={{ color: getColorValue(theme.primaryColor) }} />
                      <Award className="w-6 h-6 ml-2" style={{ color: getColorValue(theme.secondaryColor) }} />
                      <Star className="w-6 h-6 ml-2" style={{ color: getColorValue(theme.accentColor) }} />
                    </div>

                    <h1 
                      className="text-4xl font-bold text-center mb-2 bg-clip-text text-transparent"
                      style={{ 
                        backgroundImage: `linear-gradient(to right, ${getColorValue(theme.primaryColor)}, ${getColorValue(theme.accentColor)})`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                      }}
                    >
                      Lời mời tốt nghiệp
                    </h1>
                  </div>

              {/* Content - Scrollable */}
              <div 
                className="flex-1 px-8 md:px-12 py-6 overflow-y-scroll min-h-0 letter-scroll-desktop"
                style={{
                  scrollbarWidth: 'thin',
                  scrollbarColor: `${getColorValue(theme.primaryColor)} transparent`,
                }}
              >
                    <style>{`
                      .letter-scroll-desktop::-webkit-scrollbar {
                        width: 1px;
                        -webkit-appearance: none;
                      }
                      .letter-scroll-desktop::-webkit-scrollbar-track {
                        background: transparent;
                      }
                      .letter-scroll-desktop::-webkit-scrollbar-thumb {
                        background: ${getColorValue(theme.primaryColor)};
                        border-radius: 2px;
                        -webkit-appearance: none;
                      }
                      .letter-scroll-desktop::-webkit-scrollbar-thumb:hover {
                        background: ${getColorValue(theme.accentColor)};
                      }
                    `}</style>
                    <div className="letter-scroll-desktop prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p className="font-semibold">{content.greeting}</p>

                      {content.body.map((paragraph, idx) => (
                        <p key={idx} className="leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Footer - Cố định, luôn hiển thị */}
                  <div className="flex-shrink-0 px-8 md:px-12 py-6 border-t border-gray-200">
                    <p 
                      className="text-center font-semibold mb-2"
                      style={{ color: getColorValue(theme.accentColor) }}
                    >
                      {content.closing}
                    </p>
                    <p className="text-center text-rose-600 mb-1 font-bold text-lg">
                      {content.date}
                    </p>
                    <a href={content.link_location} target="_blank" className="text-center text-sm underline text-gray-500 hover:!text-blue-500">
                      {content.location}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Images with continuous scroll animation (like film reel) */}
            <div ref={imagesRef}>
              {images.map((img, idx) => {
                // Thời gian di chuyển từ dưới lên trên: 10 giây
                const scrollDuration = 10;
                // Delay ban đầu để phân bố đều các ảnh
                // Mỗi ảnh cách nhau khoảng 1.5 giây
                const initialDelay = idx * 1.5;
                
                return (
                  <div 
                    className={`fixed lg:w-48 xl:w-64 z-10`} 
                    key={idx} 
                    style={{ 
                      left: idx % 2 === 0 ? '2rem' : 'auto',
                      right: idx % 2 === 0 ? 'auto' : '2rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'transparent',
                      backgroundColor: 'transparent',
                      boxShadow: 'none',
                    }}
                  >
                    <div 
                      className="overflow-hidden rounded-xl"
                      style={{
                        animation: `imageScrollUp ${scrollDuration}s linear ${initialDelay}s infinite`,
                        opacity: 0,
                        background: 'transparent',
                        backgroundColor: 'transparent',
                        boxShadow: 'none',
                      }}
                    >
                      <div className="w-full h-auto flex items-center justify-center" style={{ background: 'transparent', backgroundColor: 'transparent' }}>
                        <picture>
                          {img.isWebp && (
                            <source srcSet={img.webpSrc} type="image/webp" />
                          )}
                          <img 
                            src={img.src} 
                            alt={img.alt || img.text} 
                            className="w-full h-auto rounded-xl" 
                            loading="lazy"
                            decoding="async"
                            style={{ 
                              background: 'transparent',
                              backgroundColor: 'transparent',
                              display: 'block',
                            }} 
                          />
                        </picture>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile View */}
      <div className={`lg:hidden min-h-screen bg-gradient-to-br ${theme.background.from} ${theme.background.via} ${theme.background.to} relative overflow-hidden`}>
        <div 
          className="envelope-animation-mobile fixed z-50 pointer-events-none w-64 h-48 bg-white rounded-lg shadow-2xl border-2"
          style={{ 
            borderColor: getColorValue(theme.primaryColor),
            top: '50%',
            left: '50%',
            transformOrigin: 'center center',
            margin: 0,
            willChange: 'transform',
          }}
        ></div>

        <FloatingIcon Icon={GraduationCap} delay={0} duration={6} startX={10} startY={20} />
        <FloatingIcon Icon={Award} delay={1} duration={7} startX={85} startY={15} />
        <FloatingIcon Icon={BookOpen} delay={2} duration={5} startX={15} startY={85} />

        <div className="content-animation min-h-screen p-4 pt-8 flex flex-col justify-center space-y-8">
          {/* Letter Content */}
          <div className="max-w-lg mx-auto mb-8 fade-in-up py-4">
            <div 
              className="bg-white/95 backdrop-blur rounded-2xl shadow-2xl border border-pink-100 flex flex-col"
              style={{ maxHeight: '85vh', height: 'auto', minHeight: '400px' }}
            >
              {/* Header - Cố định, không scroll */}
              <div className="flex-shrink-0 px-6 pt-6 pb-4 border-b border-gray-200">
                <div className="flex items-center justify-center mb-3">
                  <GraduationCap className="w-6 h-6" style={{ color: getColorValue(theme.primaryColor) }} />
                  <Award className="w-5 h-5 ml-2" style={{ color: getColorValue(theme.secondaryColor) }} />
                  <Star className="w-5 h-5 ml-2" style={{ color: getColorValue(theme.accentColor) }} />
                </div>

                <h1 
                  className="text-2xl font-bold text-center mb-2 bg-clip-text text-transparent"
                  style={{ 
                    backgroundImage: `linear-gradient(to right, ${getColorValue(theme.primaryColor)}, ${getColorValue(theme.accentColor)})`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  Lời mời tốt nghiệp
                </h1>
              </div>

              {/* Content - Scrollable */}
              <div 
                className="flex-1 px-6 py-4 overflow-y-scroll min-h-0 letter-scroll"
                style={{
                  scrollbarWidth: 'thin',
                  scrollbarColor: `${getColorValue(theme.primaryColor)} transparent`,
                }}
              >
                <style>{`
                  .letter-scroll::-webkit-scrollbar {
                    width: 1px;
                    -webkit-appearance: none;
                  }
                  .letter-scroll::-webkit-scrollbar-track {
                    background: transparent;
                  }
                  .letter-scroll::-webkit-scrollbar-thumb {
                    background: ${getColorValue(theme.primaryColor)};
                    border-radius: 2px;
                    -webkit-appearance: none;
                  }
                  .letter-scroll::-webkit-scrollbar-thumb:hover {
                    background: ${getColorValue(theme.accentColor)};
                  }
                `}</style>
                <div className="text-gray-700 space-y-3 text-sm">
                  <p className="font-semibold">{content.greeting}</p>

                  {content.body.map((paragraph, idx) => (
                    <p key={idx} className="leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Footer - Cố định, luôn hiển thị */}
              <div className="flex-shrink-0 px-6 pb-6 pt-4 border-t border-gray-200">
                <p 
                  className="text-center font-semibold mb-1"
                  style={{ color: getColorValue(theme.accentColor) }}
                >
                  {content.closing}
                </p>
                <p className="text-center text-gray-600 text-xs mb-1">
                  {content.date}
                </p>
                <a href={content.link_location} target="_blank" className="text-center text-xs underline text-gray-500 hover:text-blue-500">
                  {content.location}
                </a>
                
                {/* Button "Vẫn còn điều đặc biệt" */}
                <div className="mt-4 sm:mt-6 flex justify-center">
                  <button
                    onClick={scrollToGallery}
                    className="group relative px-4 py-2 sm:px-6 sm:py-2.5 md:px-8 md:py-3 rounded-full text-sm sm:text-base font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95"
                    style={{
                      background: `linear-gradient(135deg, ${getColorValue(theme.primaryColor)}, ${getColorValue(theme.accentColor)})`,
                      boxShadow: `0 4px 15px ${getColorValue(theme.primaryColor)}40`,
                      animation: 'buttonPulse 2s ease-in-out infinite',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = `0 6px 25px ${getColorValue(theme.primaryColor)}60`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = `0 4px 15px ${getColorValue(theme.primaryColor)}40`;
                    }}
                  >
                    <span className="relative z-10 flex items-center gap-1.5 sm:gap-2">
                      <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span className="whitespace-nowrap">Vẫn còn điều đặc biệt ở dưới <br /> (click vô tôi).</span>
                      <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                    </span>
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: `linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)`,
                        backgroundSize: '200% 100%',
                        animation: 'shimmer 2s infinite',
                      }}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Gallery Swiper */}
          <div ref={galleryRef}>
            <h2 className="text-xl font-bold text-center mb-4 text-gray-700">Những Kỷ Niệm Đẹp</h2>
            <Swiper
              modules={[Autoplay, Pagination, EffectCoverflow]}
              effect="coverflow"
              grabCursor={true}
              centeredSlides={true}
              slidesPerView={1}
              spaceBetween={20}
              coverflowEffect={{
                rotate: 30,
                stretch: 0,
                depth: 100,
                modifier: 0.8,
                slideShadows: true,
              }}
              autoplay={{
                delay: 1500,
                disableOnInteraction: false,
              }}
              loop={true}
              pagination={false}
              breakpoints={{
                640: {
                  slidesPerView: 1.2,
                  spaceBetween: 25,
                },
                768: {
                  slidesPerView: 1.5,
                  spaceBetween: 30,
                },
                1024: {
                  slidesPerView: 2,
                  spaceBetween: 35,
                },
              }}
              className="pb-12 !px-8 sm:!px-12"
            >
              {images.map((img, idx) => (
                <SwiperSlide key={idx} className="!flex !items-center !justify-center">
                  <div className="w-full max-w-[75vw] sm:max-w-[70vw] md:max-w-[380px] lg:max-w-[420px]">
                    <picture>
                      {img.isWebp && (
                        <source srcSet={img.webpSrc} type="image/webp" />
                      )}
                      <img
                        src={img.src}
                        alt={img.alt || img.text}
                        className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover rounded-xl shadow-2xl"
                        loading={idx < 2 ? "eager" : "lazy"}
                        decoding="async"
                        fetchPriority={idx === 0 ? "high" : "auto"}
                      />
                    </picture>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </>
  );
}
