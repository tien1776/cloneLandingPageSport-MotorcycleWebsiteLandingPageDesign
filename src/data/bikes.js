export const BIKES = [
  {
    slug: 'hyper-rs',
    name: 'Hyper RS',
    tag: 'Đỉnh cao',
    price: '$24,900',
    priceNote: 'Giá tham khảo, chưa gồm thuế',
    image:
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1600&q=80',
    alt: 'Mô tô thể thao Hyper RS màu đỏ',
    intro:
      'Hyper RS là tuyên ngôn sức mạnh của APEX. Được tạo ra cho những tay lái đòi hỏi sự bùng nổ tối đa, chiếc superbike này kết hợp khí động học đường đua với khả năng kiểm soát chính xác trên mọi cung đường.',
    specs: [
      { label: 'Động cơ', value: '1103cc V4' },
      { label: 'Công suất', value: '215 HP' },
      { label: 'Mô-men xoắn', value: '123 Nm' },
      { label: 'Tốc độ tối đa', value: '312 km/h' },
      { label: '0–100 km/h', value: '2.9 giây' },
      { label: 'Khối lượng ướt', value: '198 kg' },
      { label: 'Hộp số', value: '6 cấp quickshifter' },
      { label: 'Phanh', value: 'Brembo Stylema 320mm' },
    ],
    highlights: [
      'Cánh gió carbon tạo lực ép 42 kg ở 300 km/h',
      'Hệ thống IMU 6 trục với 5 chế độ lái',
      'Giảm xóc Öhlins điều chỉnh điện tử',
    ],
    colors: [
      { name: 'Đỏ đua', value: '#D3200F', note: 'Màu đặc trưng đường đua' },
      { name: 'Đen nhám', value: '#1A1717', note: 'Bí ẩn và sắc bén' },
      { name: 'Bạc thép', value: '#B7B1AA', note: 'Hiện đại, tối giản' },
    ],
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1400&q=80',
        alt: 'Hyper RS nhìn từ bên hông trong ánh sáng kịch tính',
        label: 'Thân xe khí động học',
      },
      {
        src: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80',
        alt: 'Hyper RS trong chuyển động trên đường',
        label: 'Sẵn sàng bứt tốc',
      },
      {
        src: 'https://images.unsplash.com/photo-1471466054146-e71bcc0d2bb2?auto=format&fit=crop&w=1200&q=80',
        alt: 'Cận cảnh cụm đèn trước Hyper RS',
        label: 'Chi tiết mặt trước',
      },
    ],
  },
  {
    slug: 'stealth-gt',
    name: 'Stealth GT',
    tag: 'Đường phố',
    price: '$18,400',
    priceNote: 'Giá tham khảo, chưa gồm thuế',
    image:
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1600&q=80',
    alt: 'Mô tô thể thao Stealth GT màu đen',
    intro:
      'Stealth GT mang DNA đường đua vào nhịp sống đô thị. Gọn, nhanh và sắc bén, mẫu xe này dành cho người lái muốn cảm giác thể thao mỗi ngày mà vẫn thoải mái và kiểm soát.',
    specs: [
      { label: 'Động cơ', value: '998cc Inline-4' },
      { label: 'Công suất', value: '186 HP' },
      { label: 'Mô-men xoắn', value: '108 Nm' },
      { label: 'Tốc độ tối đa', value: '285 km/h' },
      { label: '0–100 km/h', value: '3.2 giây' },
      { label: 'Khối lượng ướt', value: '186 kg' },
      { label: 'Hộp số', value: '6 cấp quickshifter' },
      { label: 'Phanh', value: 'Brembo M4 320mm' },
    ],
    highlights: [
      'Tư thế lái thể thao nhưng êm ái cho phố',
      'Kiểm soát lực kéo và chống bốc đầu thông minh',
      'Cụm đèn LED full với DRL nhận diện APEX',
    ],
    colors: [
      { name: 'Đen stealth', value: '#141212', note: 'Lặng lẽ nhưng đáng gờm' },
      { name: 'Xám gunmetal', value: '#6A6663', note: 'Chất cơ khí hiện đại' },
      { name: 'Đỏ đô', value: '#8C1B12', note: 'Điểm nhấn thể thao' },
    ],
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1400&q=80',
        alt: 'Stealth GT nhìn ngang trong studio tối',
        label: 'Dáng xe gọn gàng',
      },
      {
        src: 'https://images.unsplash.com/photo-1471466054146-e71bcc0d2bb2?auto=format&fit=crop&w=1200&q=80',
        alt: 'Cận cảnh đèn pha Stealth GT',
        label: 'Ánh nhìn sắc lẹm',
      },
      {
        src: 'https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=1200&q=80',
        alt: 'Chi tiết tay lái và đồng hồ mô tô thể thao',
        label: 'Buồng lái tập trung',
      },
    ],
  },
  {
    slug: 'track-r',
    name: 'Track R',
    tag: 'Đường đua',
    price: '$21,700',
    priceNote: 'Giá tham khảo, chưa gồm thuế',
    image:
      'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=1600&q=80',
    alt: 'Mô tô thể thao Track R nhìn từ phía trước',
    intro:
      'Track R được sinh ra cho đường đua. Mọi chi tiết đều phục vụ tốc độ vòng: nhẹ hơn, sắc hơn và phản hồi nhanh hơn. Đây là lựa chọn cho người muốn chinh phục từng apex.',
    specs: [
      { label: 'Động cơ', value: '999cc Inline-4' },
      { label: 'Công suất', value: '205 HP' },
      { label: 'Mô-men xoắn', value: '115 Nm' },
      { label: 'Tốc độ tối đa', value: '299 km/h' },
      { label: '0–100 km/h', value: '3.0 giây' },
      { label: 'Khối lượng ướt', value: '190 kg' },
      { label: 'Hộp số', value: '6 cấp racing' },
      { label: 'Phanh', value: 'Brembo Stylema R 330mm' },
    ],
    highlights: [
      'Khung sườn nhôm tối ưu độ cứng xoắn',
      'Gói track với lốp slick-ready và ABS đường đua',
      'Ghi dữ liệu vòng chạy tích hợp trên màn hình TFT',
    ],
    colors: [
      { name: 'Trắng đường đua', value: '#E7E1DA', note: 'Tinh khiết và nổi bật' },
      { name: 'Đỏ Racing', value: '#D3200F', note: 'Máu lửa trên track' },
      { name: 'Đen carbon', value: '#111010', note: 'Tối giản, tập trung hiệu năng' },
    ],
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=1400&q=80',
        alt: 'Track R nhìn từ phía trước',
        label: 'Tư thế sẵn sàng',
      },
      {
        src: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80',
        alt: 'Mô tô thể thao trên đường đua tối',
        label: 'Khí chất đường đua',
      },
      {
        src: 'https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=1200&q=80',
        alt: 'Động cơ mô tô thể thao cận cảnh',
        label: 'Trái tim cơ khí',
      },
    ],
  },
]

export function getBikeBySlug(slug) {
  return BIKES.find((bike) => bike.slug === slug)
}
