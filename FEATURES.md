# 🌟 Tính năng mới - Hiệu ứng Phong bì Thư

## 📬 Hiệu ứng Phong bì Thư

### ✨ Tính năng chính:
- **Phong bì thực tế**: Thiết kế phong bì với tem bưu điện, địa chỉ người nhận/gửi
- **Animation mở thư**: Hiệu ứng mở phong bì mượt mà với sparkle effects
- **Nội dung bên trong**: Hiển thị lá thư sau khi mở phong bì
- **Tương tác trực quan**: Nhấn nút "Mở thư" để trải nghiệm

### 🎯 Cách sử dụng:
1. Truy cập `/mailbox` để xem kho thư
2. Chọn một phong bì từ danh sách
3. Nhấn nút "Mở thư" ở giữa phong bì
4. Thưởng thức hiệu ứng mở thư và xem nội dung

## 📱 Responsive Design

### 🖥️ Desktop (1024px+):
- Phong bì hiển thị với kích thước lớn
- Layout 3 cột cho kho thư
- Hiệu ứng hover và animation đầy đủ
- Typography lớn và rõ ràng

### 📱 Tablet (768px - 1023px):
- Layout 2 cột cho kho thư
- Phong bì vừa phải
- Typography trung bình
- Touch-friendly interactions

### 📱 Mobile (320px - 767px):
- Layout 1 cột cho kho thư
- Phong bì nhỏ gọn nhưng vẫn đẹp
- Typography nhỏ nhưng dễ đọc
- Tối ưu cho touch screen

## 🎨 Các View Mode

### 📬 Chế độ Phong bì:
- Hiển thị phong bì thư với hiệu ứng mở
- Tương tác nhấn để mở thư
- Animation sparkle khi mở
- Trải nghiệm như thật

### 📄 Chế độ Thư mở:
- Hiển thị nội dung thư trực tiếp
- Layout card đẹp mắt
- Dễ đọc và in ấn
- Phù hợp cho việc chia sẻ

## 🔄 Navigation Flow

### 🏠 Trang chủ (`/`):
- Giới thiệu ứng dụng
- Liên kết đến Kho thư và Thư mẫu
- Quick links cho các loại thư mời

### 📮 Kho thư (`/mailbox`):
- Hiển thị tất cả lá thư mời
- Giao diện mailbox thực tế
- Chọn thư để xem với hiệu ứng phong bì

### 📧 Xem thư (`/invitation/:id`):
- Hiển thị thư mời cụ thể
- Toggle giữa chế độ phong bì và thư mở
- Chia sẻ và in thư

## 🎭 Animation Details

### 🌟 Hiệu ứng mở phong bì:
- **Duration**: 800ms
- **Easing**: ease-in-out
- **Sparkle effects**: 8 particles với delay khác nhau
- **Rotation**: 3D transform cho nắp phong bì

### 🎨 Background animations:
- **Floating particles**: 20 particles bay lơ lửng
- **Sparkle effects**: 4 điểm sparkle ở các góc
- **Decorative shapes**: 4 hình tròn xoay với tốc độ khác nhau

### 📱 Responsive animations:
- **Mobile**: Giảm số lượng particles để tối ưu performance
- **Tablet**: Animation vừa phải
- **Desktop**: Animation đầy đủ với hiệu ứng phức tạp

## 🛠️ Technical Implementation

### 🧩 Components:
- `EnvelopeEffect.jsx`: Component chính cho hiệu ứng phong bì
- `Mailbox.jsx`: Component kho thư với grid layout
- `InvitationCard.jsx`: Component hiển thị thư (đã cập nhật responsive)
- `DynamicBackground.jsx`: Component nền động (đã có)

### 🎨 Styling:
- **Tailwind CSS**: Responsive utilities
- **Custom animations**: Keyframes trong CSS
- **Animate.css**: Thư viện animation bổ sung
- **CSS Grid/Flexbox**: Layout responsive

### 📱 Breakpoints:
- **sm**: 640px+ (Small devices)
- **md**: 768px+ (Medium devices)
- **lg**: 1024px+ (Large devices)
- **xl**: 1280px+ (Extra large devices)

## 🚀 Performance Optimization

### ⚡ Mobile optimization:
- Giảm số lượng particles trên mobile
- Sử dụng `transform` thay vì `position` cho animations
- Lazy loading cho các component phức tạp
- CSS `will-change` cho smooth animations

### 🎯 Best practices:
- Sử dụng `requestAnimationFrame` cho animations
- Debounce các event handlers
- Optimize images và assets
- Minimize re-renders với React.memo

## 🎉 User Experience Features

### 👆 Interactive elements:
- Hover effects trên desktop
- Touch feedback trên mobile
- Loading states với skeleton
- Error handling với fallbacks

### 🎨 Visual feedback:
- Button states (hover, active, disabled)
- Progress indicators
- Success/error messages
- Smooth transitions

### 📱 Accessibility:
- Keyboard navigation support
- Screen reader friendly
- High contrast ratios
- Focus indicators

## 🔧 Customization Options

### 🎨 Theming:
- Custom colors trong `tailwind.config.js`
- Font families (Dancing Script, Playfair Display)
- Animation durations và easing

### 📝 Content:
- Thêm/sửa thư mời trong `invitations.json`
- Custom messages và styling
- Localization support

### 🎭 Animations:
- Tùy chỉnh animation timing
- Thêm/bớt hiệu ứng
- Custom keyframes
