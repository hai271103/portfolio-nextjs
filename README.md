# Portfolio Website - Next.js

Trang portfolio cá nhân được xây dựng bằng Next.js, TypeScript và Tailwind CSS.

## 🚀 Tính năng

- ✨ Hero section với giới thiệu cá nhân
- 💼 Skills section với các kỹ năng được phân loại
- 📁 Projects section để showcase các dự án
- 📧 Footer với thông tin liên hệ và social links
- 🎨 Animations mượt mà với Framer Motion
- 🌙 Responsive design cho mọi thiết bị
- ⚡ Performance tối ưu với Next.js 15

## 🛠️ Công nghệ sử dụng

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: SVG Icons

## 📦 Cài đặt

1. Clone hoặc di chuyển vào thư mục dự án:
```bash
cd portfolio-nextjs
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Chạy development server:
```bash
npm run dev
```

4. Mở trình duyệt và truy cập [http://localhost:3000](http://localhost:3000)

## 🏗️ Cấu trúc dự án

```
portfolio-nextjs/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navbar.tsx      # Navigation bar
│   ├── Hero.tsx        # Hero section
│   ├── Skills.tsx      # Skills showcase
│   ├── Projects.tsx    # Projects showcase
│   └── Footer.tsx      # Footer with contact info
├── public/             # Static files
└── package.json
```

## 🎨 Tùy chỉnh

### Thay đổi thông tin cá nhân

1. **Hero Section** - Mở `components/Hero.tsx`:
   - Thay đổi tên, title, description
   - Cập nhật social links
   - Thêm ảnh avatar của bạn vào thư mục `public/`

2. **Skills Section** - Mở `components/Skills.tsx`:
   - Cập nhật `skillsData` object với skills của bạn
   - Thay đổi categories và số giờ kinh nghiệm

3. **Projects Section** - Mở `components/Projects.tsx`:
   - Cập nhật `projects` array với các dự án của bạn
   - Thêm link, mô tả và công nghệ sử dụng

4. **Footer** - Mở `components/Footer.tsx`:
   - Cập nhật thông tin liên hệ
   - Thay đổi social links

### Thay đổi màu sắc

Chỉnh sửa màu sắc trong `tailwind.config.ts` hoặc sử dụng Tailwind classes trực tiếp trong components.

## 📱 Build cho Production

```bash
npm run build
npm start
```

## 🚀 Deploy

Dự án có thể deploy lên:

1. **Vercel** (Recommended):
```bash
npm install -g vercel
vercel
```

2. **Netlify**:
```bash
npm run build
# Upload folder .next
```

3. **Docker**:
```bash
docker build -t portfolio-nextjs .
docker run -p 3000:3000 portfolio-nextjs
```

## 📝 Scripts

- `npm run dev` - Chạy development server
- `npm run build` - Build production
- `npm start` - Chạy production server
- `npm run lint` - Chạy ESLint

## 🎯 Sử dụng cho CV

Website này được thiết kế để có thể sử dụng làm portfolio trong CV:

1. Deploy website lên Vercel/Netlify
2. Lấy URL và thêm vào CV
3. Cập nhật thông tin cá nhân trong các components
4. Thêm các dự án thực tế của bạn

## 📄 License

MIT License - Bạn có thể tự do sử dụng cho mục đích cá nhân và thương mại.

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Hãy tạo issue hoặc pull request.

## 📧 Liên hệ

- Email: your.email@example.com
- GitHub: https://github.com/yourusername
- LinkedIn: https://linkedin.com/in/yourusername

---

Made with ♡ using Next.js

