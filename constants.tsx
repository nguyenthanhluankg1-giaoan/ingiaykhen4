
import { CertificateTemplate, TextAlignment } from './types';

export const FONTS = [
  // HÀNH CHÍNH & CHUẨN MỰC (SANS-SERIF)
  { name: 'Be Vietnam Pro (Chuẩn Việt)', value: "'Be Vietnam Pro', sans-serif" },
  { name: 'Arial (Phổ thông)', value: "Arial, sans-serif" },
  { name: 'Inter (Hiện đại)', value: "'Inter', sans-serif" },
  { name: 'Roboto (Cơ bản)', value: "'Roboto', sans-serif" },
  { name: 'Montserrat (Mạnh mẽ)', value: "'Montserrat', sans-serif" },
  { name: 'Open Sans', value: "'Open Sans', sans-serif" },
  
  // TRANG TRỌNG & CỔ ĐIỂN (SERIF)
  { name: 'Times New Roman (Gốc)', value: "'Times New Roman', serif" },
  { name: 'Playfair (Bằng cấp Anh)', value: "'Playfair Display', serif" },
  { name: 'EB Garamond (Hoài cổ)', value: "'EB Garamond', serif" },
  { name: 'Noto Serif (Rõ nét)', value: "'Noto Serif', serif" },
  { name: 'Lora (Thanh lịch)', value: "'Lora', serif" },
  { name: 'Cinzel (Hoàng gia - In hoa)', value: "'Cinzel', serif" },

  // NGHỆ THUẬT & THƯ PHÁP (SCRIPT/CURSIVE)
  { name: 'Great Vibes (Thư pháp đẹp)', value: "'Great Vibes', cursive" },
  { name: 'Dancing Script (Mềm mại)', value: "'Dancing Script', cursive" },
  { name: 'Pinyon Script (Quý tộc)', value: "'Pinyon Script', cursive" },
  { name: 'Alex Brush (Bay bổng)', value: "'Alex Brush', cursive" },
  { name: 'Parisienne (Lãng mạn)', value: "'Parisienne', cursive" },
  { name: 'Tangerine (Mảnh mai)', value: "'Tangerine', cursive" },
  { name: 'Satisfy (Năng động)', value: "'Satisfy', cursive" },
  { name: 'Marck Script', value: "'Marck Script', cursive" },

  // GIÁO DỤC & TIỂU HỌC
  { name: 'Mali (Nét chữ trẻ em)', value: "'Mali', cursive" },
  { name: 'Itim (Tập viết)', value: "'Itim', cursive" },
  { name: 'Comfortaa (Bo tròn)', value: "'Comfortaa', cursive" },
  { name: 'Quicksand (Dễ thương)', value: "'Quicksand', sans-serif" }
];

// Danh sách trống theo yêu cầu người dùng
export const DEFAULT_TEMPLATES: CertificateTemplate[] = [];

// Các lớp văn bản mặc định sẽ áp dụng khi người dùng tải phôi lên
export const INITIAL_LAYERS = [
  {
    id: 'CƠ QUAN CẤP',
    content: 'TRƯỜNG TIỂU HỌC THẠNH YÊN 1',
    x: 50,
    y: 34,
    fontSize: 32,
    color: '#ff0000',
    fontFamily: "'Be Vietnam Pro', sans-serif",
    fontWeight: 'bold',
    italic: false,
    alignment: TextAlignment.CENTER
  },
  {
    id: 'TẶNG',
    content: 'Tặng',
    x: 50,
    y: 38,
    fontSize: 34,
    color: '#0f172a',
    fontFamily: "'Great Vibes', cursive",
    fontWeight: 'bold',
    italic: false,
    alignment: TextAlignment.CENTER
  },
  {
    id: 'TÊN NGƯỜI NHẬN',
    content: 'Em: NGUYỄN VĂN A',
    x: 50,
    y: 52,
    fontSize: 40,
    color: '#0f172a',
    fontFamily: "'Be Vietnam Pro', sans-serif",
    fontWeight: 'bold',
    italic: false,
    alignment: TextAlignment.CENTER
  },
  {
    id: 'ĐƠN VỊ NHẬN',
    content: 'Học sinh lớp: 5/1',
    x: 50,
    y: 57,
    fontSize: 24,
    color: '#1e293b',
    fontFamily: "'Be Vietnam Pro', sans-serif",
    fontWeight: 'normal',
    italic: true,
    alignment: TextAlignment.CENTER
  },
  {
    id: 'NỘI DUNG KHEN THƯỞNG',
    content: 'Đã có thành tích xuất sắc trong học tập và rèn luyện\nnăm học 2023 - 2024',
    x: 50,
    y: 65,
    fontSize: 28,
    color: '#334155',
    fontFamily: "'Be Vietnam Pro', sans-serif",
    fontWeight: 'normal',
    italic: true,
    alignment: TextAlignment.CENTER
  },
  {
    id: 'NGÀY KÝ',
    content: 'Thạnh Yên, ngày 25 tháng 05 năm 2024',
    x: 72,
    y: 72,
    fontSize: 15,
    color: '#1e293b',
    fontFamily: "'Be Vietnam Pro', sans-serif",
    fontWeight: 'normal',
    italic: true,
    alignment: TextAlignment.CENTER
  },
  {
    id: 'CHỨC VỤ NGƯỜI KÝ',
    content: 'HIỆU TRƯỞNG',
    x: 72,
    y: 75,
    fontSize: 16,
    color: '#0f172a',
    fontFamily: "'Be Vietnam Pro', sans-serif",
    fontWeight: 'bold',
    italic: false,
    alignment: TextAlignment.CENTER
  },
  {
    id: 'TÊN NGƯỜI KÝ',
    content: 'Nguyễn Văn B',
    x: 72,
    y: 88,
    fontSize: 14,
    color: '#0f172a',
    fontFamily: "'Be Vietnam Pro', sans-serif",
    fontWeight: 'bold',
    italic: false,
    alignment: TextAlignment.CENTER
  },
  {
    id: 'SỐ QĐ',
    content: 'Số: .../QĐ-TH',
    x: 27,
    y: 84,
    fontSize: 16,
    color: '#1e293b',
    fontFamily: "'Be Vietnam Pro', sans-serif",
    fontWeight: 'normal',
    italic: true,
    alignment: TextAlignment.CENTER
  }
];
