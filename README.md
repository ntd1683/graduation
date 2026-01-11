# 🎓 Graduation Invitation - Lá Thư Mời Tốt Nghiệp

[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-4.4.5-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3.3-38B2AC.svg)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-3.13.0-0AC775.svg)](https://greensock.com/gsap/)

Một ứng dụng web tương tác tạo và hiển thị các lá thư mời tốt nghiệp đẹp mắt với hiệu ứng hoạt hình và thiết kế responsive.

## ✨ Tính năng nổi bật

- 🎨 **Thiết kế đẹp mắt**: Giao diện hiện đại với các chủ đề màu sắc đa dạng
- 🎭 **Hiệu ứng hoạt hình**: Sử dụng GSAP và CSS animations tạo trải nghiệm mượt mà
- 🌟 **Hiệu ứng đặc biệt**: Nền động với các hạt sparkle, hiệu ứng envelope mở
- 📱 **Responsive Design**: Hoạt động hoàn hảo trên mọi thiết bị
- 🔗 **Dynamic Routing**: Tùy chỉnh nội dung qua tham số URL
- 📄 **Dữ liệu linh hoạt**: Sử dụng JSON để quản lý nội dung thư mời
- 🖨️ **Chức năng in**: Hỗ trợ in trực tiếp từ trình duyệt
- 📸 **Gallery ảnh**: Hiển thị album kỷ niệm với Swiper carousel
- 🎯 **SEO tối ưu**: Meta tags và structured data cho công cụ tìm kiếm

## 🚀 Cài đặt và chạy

### Yêu cầu hệ thống
- Node.js 16.0.0 hoặc cao hơn
- npm hoặc yarn

### Cài đặt

1. **Clone repository**:
```bash
git clone <repository-url>
cd graduation-invitation
```

2. **Cài đặt dependencies**:
```bash
npm install
```

3. **Chạy ứng dụng ở chế độ development**:
```bash
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:5173`

### Build cho production

```bash
# Build
npm run build

# Preview build
npm run preview
```

## 📖 Cách sử dụng

### Xem các lá thư mời

#### 1. Lá thư mời mặc định
```
http://localhost:5173/invitation/default
```

#### 2. Các lá thư mời cụ thể
```
http://localhost:5173/invitation/dung
http://localhost:5173/invitation/to-thanh
http://localhost:5173/invitation/quang
```

#### 3. Sử dụng query parameter
```
http://localhost:5173/invitation?invitation=dung
```

### Tùy chỉnh nội dung

1. **Chỉnh sửa dữ liệu**: Mở file `src/data/graduation-config.json`
2. **Thêm cấu hình mới**: Thêm object mới với key tùy chỉnh
3. **Truy cập**: Sử dụng URL với key tương ứng

### Ví dụ cấu trúc dữ liệu
```json
{
  "your-key": {
    "theme": {
      "name": "Tên chủ đề",
      "background": { ... },
      "primaryColor": "blue-500"
    },
    "content": {
      "title": "Lời Mời Tốt Nghiệp",
      "greeting": "Gửi tới bạn thân mến,",
      "signature": "Nguyễn Văn Minh",
      "date": "10 Giờ - Ngày 15 tháng 6 năm 2024",
      "location": "Hội trường A - Trường Đại học Công nghệ"
    },
    "images": [...]
  }
}
```

## 🎨 Tùy chỉnh giao diện

### Thay đổi màu sắc chủ đề

Chỉnh sửa file `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        'invitation-pink': '#FFB6C1',
        'invitation-gold': '#FFD700',
        'invitation-cream': '#FFF8DC',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'fadeIn': 'fadeIn 1s ease-in-out',
      }
    }
  }
}
```

### Thêm hiệu ứng mới

Sử dụng GSAP hoặc tạo animation CSS tùy chỉnh trong `tailwind.config.js`.

## 📁 Cấu trúc dự án

```
graduation-invitation/
├── public/
│   ├── graduation-cap.svg
│   └── ...
├── src/
│   ├── assets/
│   │   ├── img/
│   │   │   ├── avt_1/          # Album ảnh 1
│   │   │   ├── avt_2/          # Album ảnh 2
│   │   │   └── avt_3/          # Album ảnh 3
│   │   ├── interactive_letter.riv
│   │   └── letter.riv
│   ├── components/
│   │   ├── DynamicBackground.jsx   # Nền động với hạt
│   │   ├── EnvelopeEffect.jsx      # Hiệu ứng phong bì
│   │   ├── InvitationCard.jsx      # Component chính thư mời
│   │   ├── SEO.jsx                 # Quản lý meta tags
│   │   └── ...
│   ├── data/
│   │   ├── graduation-config.json  # Cấu hình thư mời
│   │   └── invitations.json        # Dữ liệu mẫu
│   ├── App.jsx                     # Component chính
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Styles chính
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🛠️ Công nghệ sử dụng

### Core Framework
- **React 18** - UI framework với hooks và concurrent features
- **Vite** - Build tool nhanh với HMR (Hot Module Replacement)

### Styling & Animation
- **Tailwind CSS** - Utility-first CSS framework
- **GSAP** - Professional animation library
- **Animate.css** - Cross-browser animations

### UI Components & Interactions
- **Lucide React** - Beautiful & consistent icons
- **Swiper** - Modern mobile touch slider
- **Rive** - Interactive animations

### Development Tools
- **React Router** - Declarative routing for React
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

### Dev Dependencies
- **@types/react** - TypeScript definitions
- **@vitejs/plugin-react** - Vite React plugin

## 🔧 Scripts có sẵn

```bash
npm run dev      # Chạy development server
npm run build    # Build cho production
npm run preview  # Preview production build
npm run lint     # Chạy ESLint
```

## 🌟 Demo & Screenshots

Ứng dụng bao gồm nhiều chủ đề khác nhau với thiết kế envelope 3D, hiệu ứng hạt bay, và gallery ảnh tương tác.

### Các chủ đề có sẵn:
- Default theme
- Dũng theme
- To Thanh theme
- Và nhiều theme khác...

## 🤝 Đóng góp

1. Fork dự án
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Liên hệ

Nếu bạn có câu hỏi hoặc muốn đóng góp, vui lòng tạo issue trong repository này.

---

**Lưu ý**: Dự án này được tạo ra với mục đích giáo dục và cá nhân. Tôn trọng quyền riêng tư và không sử dụng thông tin cá nhân thực tế khi triển khai.
