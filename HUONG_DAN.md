# Hướng dẫn sử dụng Portfolio Next.js

## 🎯 Giới thiệu

Đây là trang portfolio cá nhân của **Nguyễn Trọng Hải** được xây dựng bằng Next.js 15, lấy cảm hứng từ trang https://www.dungdt.id.vn/ và sử dụng dữ liệu thực tế từ CV.

## 📋 Thông tin trong Portfolio

Portfolio này bao gồm các phần:
- ✅ **Hero Section**: Giới thiệu với tên, chức vụ (Backend Developer), mục tiêu nghề nghiệp
- ✅ **About Section**: Education (FPT University) và Work Experience (FPT Software)
- ✅ **Skills Section**: Backend, Frontend, Database & OOP, Tools & Technologies
- ✅ **Projects Section**: 3 dự án thực tế (Education Management, Hotel Management, Booking Flight)
- ✅ **Footer**: Thông tin liên hệ đầy đủ

## 🚀 Chạy dự án

1. **Mở Terminal trong VSCode** (Ctrl + `)

2. **Di chuyển vào thư mục dự án**:
```bash
cd portfolio-nextjs
```

3. **Chạy development server**:
```bash
npm run dev
```

4. **Mở trình duyệt** và truy cập: http://localhost:3000

## ✏️ Tùy chỉnh thông tin cá nhân

### 1. Thay đổi thông tin trong Hero Section

Mở file: `components/Hero.tsx`

Tìm và thay đổi:
- Tên: `"Nguyen Trong Hai"` → Tên của bạn
- Chức vụ: `"Fullstack Developer"` → Chức vụ của bạn
- Mô tả: Thay đổi đoạn text giới thiệu
- Tech Stack: Thay đổi các công nghệ bạn sử dụng
- Social Links: Cập nhật URL GitHub, LinkedIn, Email

### 2. Cập nhật Skills

Mở file: `components/Skills.tsx`

Tìm object `skillsData` và thay đổi:
- Tên skills
- Số giờ kinh nghiệm
- Thêm/xóa categories

### 3. Thêm Projects của bạn

Mở file: `components/Projects.tsx`

Tìm array `projects` và thay đổi:
- Title: Tên dự án
- Role: Vai trò của bạn
- Description: Mô tả dự án
- Technologies: Công nghệ sử dụng
- Link: Link đến dự án

### 4. Cập nhật Footer

Mở file: `components/Footer.tsx`

Thay đổi:
- Email
- Số điện thoại
- Địa chỉ
- Social links

## 📸 Thêm ảnh Avatar

1. Đặt ảnh avatar của bạn vào thư mục `public/` (ví dụ: `avatar.jpg`)
2. Mở `components/Hero.tsx`
3. Tìm phần "Placeholder avatar"
4. Thay thế bằng:
```tsx
<Image 
  src="/avatar.jpg" 
  alt="Your Name" 
  fill 
  className="object-cover"
/>
```

## 🎨 Thay đổi màu sắc

Các màu chủ đạo trong dự án:
- Primary: `blue-600` (xanh dương)
- Secondary: `purple-600` (tím)

Để thay đổi, tìm các class Tailwind trong components và thay thế:
- `bg-blue-600` → `bg-green-600` (màu xanh lá)
- `text-blue-600` → `text-green-600`
- `from-blue-500 to-purple-600` → màu gradient của bạn

## 🚀 Deploy lên Vercel

1. Push code lên GitHub repository

2. Truy cập https://vercel.com

3. Đăng nhập và nhấn "New Project"

4. Import repository từ GitHub

5. Vercel sẽ tự động detect Next.js và deploy

6. Lấy URL và thêm vào CV của bạn!

## 📝 Các lệnh quan trọng

```bash
# Chạy development
npm run dev

# Build production
npm run build

# Chạy production
npm start

# Kiểm tra lỗi
npm run lint
```

## 🆘 Gặp vấn đề?

### Lỗi "Module not found"
```bash
npm install
```

### Port 3000 đã được sử dụng
```bash
npm run dev -- -p 3001
```

### Lỗi build
```bash
rm -rf .next
npm run build
```

## 💡 Tips

1. **Sử dụng ảnh chất lượng cao** cho avatar và projects
2. **Viết mô tả ngắn gọn** nhưng đầy đủ thông tin
3. **Cập nhật thường xuyên** với projects mới
4. **Test trên mobile** để đảm bảo responsive
5. **Tối ưu SEO** bằng cách cập nhật metadata trong `app/layout.tsx`

## 📚 Tài nguyên học thêm

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)

---

Chúc bạn thành công với portfolio của mình! 🎉
