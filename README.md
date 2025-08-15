ReactMovieWebsite

Giao diện web xem phim viết bằng React + Vite + Tailwind CSS.
Mục tiêu:Gọi API hiển thị phim, duyệt phim, tìm kiếm, xem chi tiết, danh sách yêu thích
Tích hợp gọi API dữ liệu phim có sẵn trên :https://developer.themoviedb.org/reference/intro/getting-started

✨ Tính năng làm được

- Duyệt danh sách phim theo thể loại / xu hướng
- Tìm kiếm theo tên phim
- Trang chi tiết: mô tả, năm phát hành, điểm đánh giá
- Repo khởi tạo từ template React + Vite; cấu hình Tailwind đã có sẵn trong dự án.

🧱 Công nghệ

React 18 + Vite (HMR, build nhanh) – theo README mặc định của Vite trong repo.

Tailwind CSS + PostCSS (đã có tailwind.config.js, postcss.config.js).

🚀 Hướng dẫn chạy dự án 
# Cài dependencies
npm install

# Chạy dev server
npm run dev

# Build production
npm run build

# Xem build
npm run preview


Đây là bộ script mặc định của dự án Vite.

⚙️ Cấu hình (tùy chọn) – tích hợp API phim

Bạn có thể dùng TMDB hoặc OMDb. Ví dụ TMDB (khuyến nghị):

Tạo file .env ở thư mục gốc:

VITE_TMDB_API_KEY=your_api_key
VITE_TMDB_READ_TOKEN=your_read_access_token   # (nếu dùng Bearer)


Tạo file tiện ích gọi API (ví dụ src/lib/tmdb.js) và dùng import.meta.env.VITE_TMDB_API_KEY.

Không commit API key thật; dùng biến môi trường trong CI/CD.

🗂️ Cấu trúc thư mục (gợi ý)
src/
├─ assets/            # ảnh, biểu tượng, font...
├─ components/        # UI components (Card, Navbar, Rating...)
├─ pages/             # Home, Search, MovieDetail, Favorites
├─ routes/            # cấu hình router
├─ services/          # gọi API (tmdb.js / omdb.js)
├─ store/             # (tùy) Zustand/Redux
├─ styles/            # (tùy) CSS bổ sung
└─ main.jsx, App.jsx

🧪 Kiểm thử (tùy chọn)

Jest + React Testing Library cho unit test.

Playwright/Cypress cho e2e test.

🛡️ Bảo mật & chất lượng

Không commit secrets (API keys) / .env

Bật ESLint/Prettier; thêm Husky + lint-staged (pre-commit) nếu cần.

🚢 Triển khai

Vercel/Netlify: import repo → chọn framework Vite

Static hosting: npm run build 

📄 Tác giả
Tác giả: Trần Phúc Bình
Email: tranphucbinh201@gmail.com
