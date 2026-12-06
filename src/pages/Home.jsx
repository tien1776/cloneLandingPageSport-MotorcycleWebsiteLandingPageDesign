import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BIKES } from '../data/bikes'
import BookingForm from '../components/BookingForm.jsx'

const NAV_LINKS = [
  { label: 'Mẫu xe', href: '#models' },
  { label: 'Hiệu năng', href: '#performance' },
  { label: 'Trải nghiệm', href: '#experience' },
  { label: 'Thư viện', href: '#gallery' },
]

const STATS = [
  { value: '312', unit: 'km/h', label: 'Tốc độ tối đa' },
  { value: '215', unit: 'HP', label: 'Công suất cực đại' },
  { value: '2.9', unit: 'giây', label: '0–100 km/h' },
]

const FEATURES = [
  {
    number: '01',
    title: 'Thân xe carbon khí động học',
    text: 'Dàn áo được tạo hình trong hầm gió giúp cắt lực cản và giữ vững quỹ đạo ở tốc độ cao.',
  },
  {
    number: '02',
    title: 'Khung gầm tinh chỉnh đua',
    text: 'Khung xe cứng, nhẹ, cho phản hồi sắc lẹm trong từng góc cua.',
  },
  {
    number: '03',
    title: 'Kiểm soát thông minh',
    text: 'Chế độ lái, kiểm soát lực kéo và ABS được tinh chỉnh cho cả đường phố lẫn đường đua.',
  },
]

const GALLERY = [
  {
    src: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80',
    alt: 'Người lái mô tô thể thao trên cung đường lúc hoàng hôn',
    label: 'Sinh ra cho đường đua',
    size: 'wide',
  },
  {
    src: 'https://images.unsplash.com/photo-1471466054146-e71bcc0d2bb2?auto=format&fit=crop&w=900&q=80',
    alt: 'Cận cảnh đèn pha và mặt trước mô tô thể thao',
    label: 'Chi tiết chuẩn xác',
    size: 'tall',
  },
  {
    src: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=900&q=80',
    alt: 'Góc nghiêng mô tô thể thao màu tối',
    label: 'Đường nét thuần khiết',
    size: 'tall',
  },
]

function ArrowIcon() {
  return (
    <svg
      className="btn-arrow"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 12h14m-6-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export default function Home() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0)
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [location.hash, location.pathname])

  return (
    <div className="app">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Trang chủ Apex">
            <span className="brand-mark" aria-hidden="true">
              <span className="brand-mark-line" />
              <span className="brand-mark-line" />
            </span>
            <span className="brand-wordmark">APEX</span>
          </a>

          <nav className="main-nav" aria-label="Điều hướng chính">
            <ul className="nav-list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a className="nav-link" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a className="header-cta" href="#contact">
            <span>Đặt lịch lái thử</span>
            <ArrowIcon />
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label="Mở menu"
            aria-expanded="false"
            aria-controls="mobile-nav"
            onClick={(e) => {
              const btn = e.currentTarget
              const nav = document.getElementById('mobile-nav')
              const expanded = btn.getAttribute('aria-expanded') === 'true'
              btn.setAttribute('aria-expanded', String(!expanded))
              btn.setAttribute('aria-label', expanded ? 'Mở menu' : 'Đóng menu')
              nav.classList.toggle('is-open', !expanded)
            }}
          >
            <span className="menu-bar" />
            <span className="menu-bar" />
          </button>
        </div>

        <nav className="mobile-nav" id="mobile-nav" aria-label="Di động">
          <ul className="mobile-nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  className="mobile-nav-link"
                  href={link.href}
                  onClick={() => {
                    const nav = document.getElementById('mobile-nav')
                    const btn = document.querySelector('.menu-toggle')
                    nav.classList.remove('is-open')
                    btn.setAttribute('aria-expanded', 'false')
                    btn.setAttribute('aria-label', 'Mở menu')
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a className="mobile-nav-cta" href="#contact">
                Đặt lịch lái thử
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="Giới thiệu">
          <div className="hero-bg" aria-hidden="true">
            <img
              className="hero-bg-image"
              src="https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1800&q=80"
              alt=""
              fetchPriority="high"
              decoding="async"
            />
            <div className="hero-bg-overlay" />
            <div className="hero-bg-glow" />
          </div>

          <div className="container hero-inner">
            <div className="hero-top">
              <p className="section-label hero-eyebrow">
                <span>Chuẩn mực mới của tốc độ</span>
              </p>
              <p className="hero-index" aria-hidden="true">
                001 / 004
              </p>
            </div>

            <div className="hero-content">
              <p className="hero-kicker">Mô tô thể thao</p>
              <h1 className="hero-title">
                <span className="hero-title-line">Bản năng</span>
                <span className="hero-title-line hero-title-line--accent">
                  Tốc độ<span className="hero-title-dot">.</span>
                </span>
              </h1>

              <div className="hero-copy">
                <p className="hero-lead">
                  Sinh ra cho những người không chịu đi sau. Trải nghiệm sức mạnh thô,
                  kỹ thuật chính xác và cảm giác lái phá vỡ mọi giới hạn.
                </p>
                <div className="hero-actions">
                  <a className="btn-primary" href="#models">
                    <span>Khám phá mẫu xe</span>
                    <ArrowIcon />
                  </a>
                  <a className="btn-ghost" href="#experience">
                    <span className="btn-ghost-line" aria-hidden="true" />
                    <span>Xem phim giới thiệu</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-bottom">
              <div className="hero-stats">
                {STATS.map((stat) => (
                  <div className="stat" key={stat.label}>
                    <div className="stat-value">
                      <span className="stat-number">{stat.value}</span>
                      <span className="stat-unit">{stat.unit}</span>
                    </div>
                    <p className="stat-label">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="hero-scroll" aria-hidden="true">
                <span className="hero-scroll-line" />
                <span className="hero-scroll-text">Cuộn xuống</span>
              </div>
            </div>
          </div>

          <div className="hero-side" aria-hidden="true">
            <span className="hero-side-text">APEX-001</span>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...Array(2)].map((_, i) => (
              <div className="marquee-group" key={i}>
                <span className="marquee-item">Hiệu năng</span>
                <span className="marquee-star" />
                <span className="marquee-item">Chính xác</span>
                <span className="marquee-star" />
                <span className="marquee-item">Sức mạnh</span>
                <span className="marquee-star" />
                <span className="marquee-item">Kiểm soát</span>
                <span className="marquee-star" />
              </div>
            ))}
          </div>
        </div>

        <section className="models section" id="models" aria-labelledby="models-heading">
          <div className="container">
            <div className="section-head">
              <div className="section-head-left">
                <p className="section-label">
                  <span>Dòng xe</span>
                </p>
                <h2 className="section-title" id="models-heading">
                  Chọn cỗ máy
                  <br />
                  <span className="text-outline">của bạn.</span>
                </h2>
              </div>
              <p className="section-lead">
                Ba cỗ máy. Một đam mê. Mỗi chiếc được tạo ra để thống trị địa hình
                của riêng nó — từ đường phố mở đến vạch xuất phát đường đua.
              </p>
            </div>

            <div className="models-grid">
              {BIKES.map((model, index) => (
                <article className="model-card" key={model.slug}>
                  <Link className="model-card-media" to={`/mau-xe/${model.slug}`} aria-label={`Xem chi tiết ${model.name}`}>
                    <span className="model-card-index">
                      0{index + 1} / {model.tag}
                    </span>
                    <img
                      className="model-card-image"
                      src={model.image}
                      alt={model.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="model-card-overlay" aria-hidden="true" />
                    <span className="model-card-hover">
                      <span>Xem chi tiết</span>
                      <ArrowIcon />
                    </span>
                  </Link>
                  <div className="model-card-body">
                    <div className="model-card-top">
                      <h3 className="model-card-name">{model.name}</h3>
                      <p className="model-card-price">{model.price}</p>
                    </div>
                    <div className="model-card-specs">
                      <span className="model-spec">
                        <span className="model-spec-label">Động cơ</span>
                        <span className="model-spec-value">{model.specs[0].value}</span>
                      </span>
                      <span className="model-spec">
                        <span className="model-spec-label">Công suất</span>
                        <span className="model-spec-value">{model.specs[1].value}</span>
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="performance section" id="performance" aria-labelledby="performance-heading">
          <div className="container performance-inner">
            <div className="performance-visual">
              <p className="section-label">
                <span>Hiệu năng</span>
              </p>
              <h2 className="performance-title" id="performance-heading">
                Vượt ngoài
                <br />
                giới hạn.
              </h2>
              <p className="performance-lead">
                Mỗi chi tiết được chế tạo vì một mục đích duy nhất: tạo nên kết nối
                không khoan nhượng giữa người lái và cỗ máy.
              </p>
              <a className="btn-primary btn-primary--red" href="#contact">
                <span>Cấu hình xe của bạn</span>
                <ArrowIcon />
              </a>
            </div>

            <div className="performance-stats">
              <div className="perf-stat">
                <p className="perf-stat-value">
                  1103<span className="perf-stat-unit">cc</span>
                </p>
                <p className="perf-stat-label">Dung tích động cơ V4</p>
              </div>
              <div className="perf-stat">
                <p className="perf-stat-value">
                  14.5<span className="perf-stat-unit">kg</span>
                </p>
                <p className="perf-stat-label">Lợi thế tỷ lệ công suất/trọng lượng</p>
              </div>
              <div className="perf-stat">
                <p className="perf-stat-value">
                  6<span className="perf-stat-unit">trục</span>
                </p>
                <p className="perf-stat-label">Hỗ trợ lái IMU 6 trục</p>
              </div>
              <div className="perf-stat">
                <p className="perf-stat-value">
                  320<span className="perf-stat-unit">mm</span>
                </p>
                <p className="perf-stat-label">Phanh đua Brembo</p>
              </div>
            </div>
          </div>
        </section>

        <section className="experience section" id="experience" aria-labelledby="experience-heading">
          <div className="container experience-inner">
            <div className="experience-media">
              <div className="experience-media-frame">
                <img
                  className="experience-image"
                  src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80"
                  alt="Người lái mô tô thể thao trên cung đường thoáng"
                  loading="lazy"
                  decoding="async"
                />
                <div className="experience-media-tag">
                  <span className="experience-media-tag-dot" aria-hidden="true" />
                  <span>Cảm giác lái</span>
                </div>
              </div>
              <div className="experience-note">
                <p className="experience-note-big">01</p>
                <p className="experience-note-text">
                  Được thiết kế để mỗi lần lên xe đều như khoảnh khắc chờ đèn xuất phát.
                </p>
              </div>
            </div>

            <div className="experience-content">
              <p className="section-label">
                <span>Trải nghiệm</span>
              </p>
              <h2 className="section-title" id="experience-heading">
                Chế tạo cho
                <br />
                <span className="text-red">người không sợ hãi.</span>
              </h2>
              <p className="experience-lead">
                Đây không chỉ là một cỗ máy. Đó là tuyên ngôn về bản lĩnh —
                sự kết hợp giữa sức mạnh thô và khả năng kiểm soát tinh tế,
                đáp ứng mọi bản năng của bạn.
              </p>

              <div className="feature-list">
                {FEATURES.map((feature) => (
                  <div className="feature-item" key={feature.number}>
                    <span className="feature-number">{feature.number}</span>
                    <div className="feature-body">
                      <h3 className="feature-title">{feature.title}</h3>
                      <p className="feature-text">{feature.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="gallery section" id="gallery" aria-labelledby="gallery-heading">
          <div className="container">
            <div className="section-head section-head--row">
              <div>
                <p className="section-label">
                  <span>Thư viện</span>
                </p>
                <h2 className="section-title" id="gallery-heading">
                  Mọi góc nhìn.
                  <br />
                  <span className="text-outline">Đậm chất riêng.</span>
                </h2>
              </div>
              <a className="link-arrow" href="#contact">
                <span>Đặt lịch xem xe</span>
                <ArrowIcon />
              </a>
            </div>

            <div className="gallery-grid">
              {GALLERY.map((item) => (
                <figure className={`gallery-item gallery-item--${item.size}`} key={item.label}>
                  <div className="gallery-media">
                    <img
                      className="gallery-image"
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="gallery-overlay" aria-hidden="true" />
                  </div>
                  <figcaption className="gallery-caption">
                    <span className="gallery-caption-line" aria-hidden="true" />
                    <span className="gallery-caption-text">{item.label}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="booking section booking--home" id="contact" aria-labelledby="booking-home-heading">
          <div className="container booking-inner">
            <div className="booking-intro">
              <p className="section-label"><span>Đặt lịch lái thử</span></p>
              <h2 className="section-title" id="booking-home-heading">
                Đam mê tiếp theo
                <br />
                <span className="text-red">bắt đầu tại đây.</span>
              </h2>
              <p className="detail-lead">
                Đặt lịch lái thử riêng và cảm nhận sức mạnh thật sự của APEX trên đường.
                Chọn mẫu xe bạn muốn, chúng tôi sẽ liên hệ xác nhận.
              </p>
              <div className="booking-contact-points">
                <div className="booking-contact-point">
                  <span className="booking-contact-label">Hotline</span>
                  <a className="booking-contact-value" href="tel:+18005551234">+1 (800) 555-1234</a>
                </div>
                <div className="booking-contact-point">
                  <span className="booking-contact-label">Email</span>
                  <a className="booking-contact-value" href="mailto:hello@apex-moto.com">hello@apex-moto.com</a>
                </div>
                <div className="booking-contact-point">
                  <span className="booking-contact-label">Showroom</span>
                  <span className="booking-contact-value">Los Angeles, CA</span>
                </div>
              </div>
            </div>
            <div className="booking-panel">
              <BookingForm bikes={BIKES} defaultBike={BIKES[0]?.name} selectedColorName="" />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-wordmark">APEX</div>
              <p className="footer-tagline">
                Mô tô thể thao dành cho những người không chịu đi sau.
              </p>
            </div>

            <div className="footer-cols">
              <div className="footer-col">
                <p className="footer-heading">Điều hướng</p>
                <ul className="footer-list">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a className="footer-link" href={link.href}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="footer-col">
                <p className="footer-heading">Liên hệ</p>
                <ul className="footer-list">
                  <li>
                    <a className="footer-link" href="mailto:hello@apex-moto.com">
                      hello@apex-moto.com
                    </a>
                  </li>
                  <li>
                    <a className="footer-link" href="tel:+18005551234">
                      +1 (800) 555-1234
                    </a>
                  </li>
                  <li>
                    <span className="footer-text">Los Angeles, CA</span>
                  </li>
                </ul>
              </div>
              <div className="footer-col">
                <p className="footer-heading">Theo dõi</p>
                <ul className="footer-list">
                  <li>
                    <a className="footer-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer noopener">
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a className="footer-link" href="https://www.youtube.com/" target="_blank" rel="noreferrer noopener">
                      YouTube
                    </a>
                  </li>
                  <li>
                    <a className="footer-link" href="https://x.com/" target="_blank" rel="noreferrer noopener">
                      X / Twitter
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copy">
              &copy; 2026 APEX Motorcycles. Bảo lưu mọi quyền.
            </p>
            <p className="footer-note">
              Tạo ra để chinh phục mọi cung đường.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
