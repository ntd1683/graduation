import { useEffect } from 'react';

/**
 * Component SEO để quản lý meta tags và structured data
 * @param {Object} props
 * @param {Object} props.config - Config của người dùng
 * @param {string} props.personName - Tên người (từ URL)
 * @param {Array} props.processedImages - Mảng ảnh đã được xử lý (có src đầy đủ)
 */
export default function SEO({ config, personName, processedImages = [] }) {
  useEffect(() => {
    if (!config) return;

    const content = config.content;
    const theme = config.theme;
    const baseUrl = window.location.origin;
    const currentPath = window.location.pathname;
    const fullUrl = `${baseUrl}${currentPath}`;

    // Lấy tên từ theme.name nếu có, nếu không thì tạo từ personName
    const personDisplayName = theme?.name || 
      (personName === 'default' 
        ? 'Thiệp Mời Tốt Nghiệp' 
        : personName.charAt(0).toUpperCase() + personName.slice(1));
    const pageTitle = `${content.title} - ${personDisplayName}`;
    
    // Tạo description từ nội dung - đảm bảo có tên người
    const description = content.subtitle 
      ? `${content.subtitle} - ${personDisplayName}`
      : content.body?.[0]?.substring(0, 140) 
        ? `${content.body[0].substring(0, 140)}... - ${personDisplayName}`
        : `Thiệp mời tốt nghiệp của ${personDisplayName}. ${content.date} tại ${content.location}`;

    // Lấy ảnh đầu tiên làm og:image (ưu tiên webp, fallback về ảnh gốc)
    const firstImage = processedImages?.[0] || config.images?.[0];
    let ogImage = `${baseUrl}/graduation-cap.svg`; // Default
    
    if (firstImage) {
      // Nếu có processedImages, sử dụng webpSrc hoặc src
      if (firstImage.webpSrc) {
        ogImage = firstImage.webpSrc.startsWith('http') 
          ? firstImage.webpSrc 
          : `${baseUrl}${firstImage.webpSrc}`;
      } else if (firstImage.src) {
        // Xử lý path: nếu là Vite asset URL, giữ nguyên; nếu là relative path, thêm baseUrl
        if (firstImage.src.startsWith('http')) {
          ogImage = firstImage.src;
        } else if (firstImage.src.startsWith('/')) {
          ogImage = `${baseUrl}${firstImage.src}`;
        } else {
          ogImage = `${baseUrl}/${firstImage.src}`;
        }
      }
    }

    // Helper function để update hoặc create meta tag
    const setMetaTag = (name, content, attribute = 'name') => {
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper function để update hoặc create link tag
    const setLinkTag = (rel, href) => {
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
    };

    // Update document title
    document.title = pageTitle;

    // Basic meta tags
    setMetaTag('description', description);
    setMetaTag('keywords', `tốt nghiệp, lễ tốt nghiệp, thiệp mời, ${personDisplayName}, ${content.location}`);
    setMetaTag('author', content.signature || personDisplayName);
    setMetaTag('robots', 'index, follow');

    // Open Graph tags (Facebook, LinkedIn, etc.)
    setMetaTag('og:title', pageTitle, 'property');
    setMetaTag('og:description', description, 'property');
    setMetaTag('og:image', ogImage, 'property');
    setMetaTag('og:image:url', ogImage, 'property');
    setMetaTag('og:image:type', 'image/webp', 'property');
    setMetaTag('og:image:width', '1200', 'property');
    setMetaTag('og:image:height', '630', 'property');
    setMetaTag('og:url', fullUrl, 'property');
    setMetaTag('og:type', 'website', 'property');
    setMetaTag('og:locale', 'vi_VN', 'property');
    setMetaTag('og:site_name', 'Thiệp Mời Tốt Nghiệp', 'property');
    
    // Thêm meta tags cho Zalo (Zalo sử dụng og tags tương tự Facebook)
    setMetaTag('og:image:alt', `${content.title} - ${personDisplayName}`, 'property');

    // Twitter Card tags
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', pageTitle);
    setMetaTag('twitter:description', description);
    setMetaTag('twitter:image', ogImage);

    // Canonical URL
    setLinkTag('canonical', fullUrl);

    // Structured Data (JSON-LD) cho SEO tốt hơn
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: content.title,
      description: description,
      startDate: extractDate(content.date),
      location: {
        '@type': 'Place',
        name: content.location,
        address: {
          '@type': 'PostalAddress',
          addressLocality: content.location,
        },
        ...(content.link_location && {
          geo: {
            '@type': 'GeoCoordinates',
            url: content.link_location,
          },
        }),
      },
      organizer: {
        '@type': 'Person',
        name: personDisplayName,
        ...(content.signature && { description: content.signature }),
      },
      image: ogImage,
      url: fullUrl,
    };

    // Remove existing structured data script
    const existingScript = document.querySelector('script[type="application/ld+json"][data-seo]');
    if (existingScript) {
      existingScript.remove();
    }

    // Add new structured data script
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo', 'true');
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);

    // Cleanup function
    return () => {
      // Không cần cleanup vì sẽ được update lại khi config thay đổi
    };
  }, [config, personName, processedImages]);

  return null; // Component không render gì
}

/**
 * Helper function để extract date từ string
 * @param {string} dateString - String date từ config
 * @returns {string} ISO date string hoặc empty string
 */
function extractDate(dateString) {
  if (!dateString) return '';
  
  // Try to extract date from format like "10 Giờ - Ngày 09 tháng 1 năm 2026"
  // Pattern: "Ngày DD tháng MM năm YYYY" hoặc "DD tháng MM năm YYYY"
  const match = dateString.match(/(?:Ngày\s+)?(\d{1,2})\s+tháng\s+(\d{1,2})\s+năm\s+(\d{4})/);
  if (match) {
    const [, day, month, year] = match;
    // Format: YYYY-MM-DD
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  }
  
  // Fallback: return empty string
  return '';
}

