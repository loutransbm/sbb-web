import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Khóa GRP — 15 bài trụ (tách từ Giao_trinh_GRP_Master). Xem scripts/split-grp.mjs
const grp = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/grp' }),
  schema: z.object({
    module: z.string(),      // "1.1"
    zone: z.number(),        // 1..5
    zoneTitle: z.string(),
    title: z.string(),
    subtitle: z.string().optional().default(''),
    order: z.number(),       // 1..15
  }),
});

// Lớp 2 — 6 bài "đào sâu theo nước" (tách từ GRP_BaiTheoNuoc). Xem scripts/split-grp-nuoc.mjs
const grp2 = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/grp2' }),
  schema: z.object({
    code: z.string(),        // "my"
    name: z.string(),        // "Mỹ"
    enName: z.string().optional().default(''),
    flag: z.string(),        // "🇺🇸"
    order: z.number(),       // 1..6
    subtitle: z.string().optional().default(''),
  }),
});

// Lớp 3 — 6 "cẩm nang sâu theo nước" (tách từ GRP_*_Handbook_DaoSau). Xem scripts/split-grp-handbook.mjs
const grp3 = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/grp3' }),
  schema: z.object({
    code: z.string(),        // "my"
    name: z.string(),        // "Mỹ"
    enName: z.string().optional().default(''),
    flag: z.string(),        // "🇺🇸"
    order: z.number(),       // 1..6
    title: z.string(),       // tiêu đề handbook (đã bỏ emoji)
    subtitle: z.string().optional().default(''),
  }),
});

// News — bài blog/tin (bê chung từ /content/news, dùng schema build spec mục 7)
const news = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: '../../content/news' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    // Tiêu đề / mô tả tiếng Anh (tuỳ chọn) — chỉ dùng cho thẻ tin trên trang chủ bản EN; thiếu thì hiện bản Việt
    title_en: z.string().optional(),
    description_en: z.string().optional(),
    image: z.string().optional(),   // thumbnail (card)
    hero: z.string().optional(),    // ảnh đầu bài
    cum_chinh: z.enum([
      'tu-duy-ra-the-gioi', 'reality-check', 'internship-j1',
      'grp', 'office-tour', 'tieng-noi-hanh-trinh',
      'du-hoc', 'trai-he-dong'
    ]),
    lang_kinh: z.enum(['sinh-vien', 'phu-huynh']).default('sinh-vien'),
    loai: z.enum([
      'story', 'reality-check', 'guide', 'explainer',
      'path-step', 'resource', 'update', 'voice'
    ]),
    chuong_trinh: z.array(
      z.enum(['j1', 'trainee', '407', 'office-tour', 'grp', 'du-hoc', 'trai-he-dong'])
    ).max(2).optional(),
    giai_doan: z.enum([
      'kham-pha', 'hieu', 'chuan-bi', 'hanh-dong'
    ]).optional(),
    hub: z.string(),
    read_next: z.array(z.string()).min(2).max(3),
    published: z.coerce.date(),
    featured: z.boolean().optional(),
    // Ghim lên đầu trang News + thẻ lớn trang chủ, bất kể ngày đăng
    // true = ghim; số = ghim có thứ tự (1 đứng đầu). Bài ghim nằm trên mọi bài thường.
    pinned: z.union([z.boolean(), z.number()]).optional(),
  })
});

// Jobs / Placements — bảng tin việc làm (mỗi job 1 file). Trang /placements liệt kê + lọc + apply.
const jobs = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/jobs' }),
  schema: z.object({
    code: z.string().optional(),       // mã tin nội bộ, vd "SBB-01" (bảng đối chiếu tên DN để ngoài repo)
    title: z.string(),                 // chức danh, vd "Culinary Intern"
    company: z.string(),               // mô tả loại DN (ẩn danh), vd "Nhà máy linh kiện ô tô"
    company_en: z.string().optional(),               // host/nhà tuyển dụng
    logo: z.string().optional(),       // logo host (optional; thiếu -> monogram)
    image: z.string().optional(),      // ảnh đầu thẻ
    source: z.string().optional(),     // nguồn tin nội bộ: gis | aag
    location: z.string(),              // "Orlando, FL, USA"
    country: z.string().default('Mỹ'), // để lọc theo nước
    type: z.enum(['j1', 'j1-intern', 'j1-trainee', '407', 'other']), // chương trình/visa
    field: z.string(),                 // ngành: Hospitality / Culinary / F&B / Front Office...
    pay: z.string().optional(),        // "$15/giờ" hoặc "$2,600/tháng"
    pay_en: z.string().optional(),
    duration: z.string().optional(),   // "12 tháng"
    duration_en: z.string().optional(),
    start: z.string().optional(),      // "Từ 01/2027"
    start_en: z.string().optional(),
    positions: z.number().optional(),  // số suất
    deadline: z.coerce.date().optional(),
    summary: z.string().optional(),    // mô tả ngắn (card)
    summary_en: z.string().optional(),
    requirements: z.array(z.string()).optional(),
    benefits: z.array(z.string()).optional(),
    featured: z.boolean().optional(),
    published: z.coerce.date(),
  }),
});

export const collections = { grp, grp2, grp3, news, jobs };
