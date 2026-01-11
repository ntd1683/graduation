# 🖼️ Hướng dẫn Tối ưu Ảnh

## 📋 Tổng quan

Script `optimize-image.sh` giúp chuyển đổi tất cả ảnh (jpg, png, jpeg) thành định dạng WebP để tối ưu hiệu suất và giảm kích thước file.

## 🚀 Cách sử dụng

### 1. Chạy script optimize ảnh

```bash
# Chạy với thư mục mặc định (src/assets/img)
./optimize-image.sh

# Hoặc chỉ định thư mục cụ thể
./optimize-image.sh src/assets/img/avt_1
```

### 2. Script sẽ tự động:

- ✅ Kiểm tra và cài đặt `cwebp` nếu chưa có
- ✅ Tìm tất cả file `.jpg`, `.jpeg`, `.png` trong thư mục
- ✅ Chuyển đổi sang `.webp` với quality 85%
- ✅ Bỏ qua file đã có webp version
- ✅ Hiển thị thống kê giảm kích thước

### 3. Kết quả

Sau khi chạy script, bạn sẽ có:
- File gốc: `11.png`
- File webp: `11.webp` (tự động được sử dụng trong code)

## 💡 Cách hoạt động trong Code

### Tự động phát hiện WebP

Code đã được cập nhật để:
1. **Tự động import** cả file gốc và webp
2. **Kiểm tra webp tồn tại** trước khi hiển thị
3. **Fallback về file gốc** nếu không có webp
4. **Sử dụng `<picture>` tag** với `<source>` để browser tự chọn format tốt nhất

### Ví dụ trong code:

```jsx
<picture>
  {img.isWebp && (
    <source srcSet={img.webpSrc} type="image/webp" />
  )}
  <img 
    src={img.src} 
    alt={img.alt || img.text}
    loading="lazy"
    decoding="async"
  />
</picture>
```

## ⚡ Tối ưu Performance

### Đã được áp dụng:

1. **Lazy Loading**: Ảnh chỉ load khi sắp hiển thị
   - Ảnh đầu tiên: `loading="eager"` + `fetchPriority="high"`
   - Ảnh khác: `loading="lazy"`

2. **Async Decoding**: `decoding="async"` để không block rendering

3. **Preload ảnh đầu tiên**: Tự động preload ảnh đầu tiên khi config được load

4. **WebP Format**: Giảm kích thước file 30-50% so với PNG/JPG

## 📊 Lợi ích

- ✅ **Giảm kích thước file**: 30-50% nhỏ hơn
- ✅ **Tải nhanh hơn**: Đặc biệt trên mobile với mạng chậm
- ✅ **Tự động fallback**: Vẫn hoạt động nếu không có webp
- ✅ **Browser tự chọn**: Browser tự động chọn format tốt nhất

## 🔧 Troubleshooting

### Script không chạy được

```bash
# Cấp quyền thực thi
chmod +x optimize-image.sh

# Kiểm tra cwebp đã cài chưa
which cwebp
```

### Ảnh không hiển thị webp

1. Kiểm tra file webp đã được tạo chưa
2. Kiểm tra import path trong code có đúng không
3. Clear cache và rebuild:
   ```bash
   npm run build
   ```

## 📝 Lưu ý

- Script sẽ **bỏ qua** file đã có webp version (không convert lại)
- Chất lượng webp: **85%** (cân bằng giữa chất lượng và kích thước)
- File gốc **không bị xóa**, chỉ tạo thêm file webp

