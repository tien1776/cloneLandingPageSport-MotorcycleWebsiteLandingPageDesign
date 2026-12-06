import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BIKES, getBikeBySlug } from '../data/bikes'
import BookingForm from '../components/BookingForm.jsx'

function ArrowIcon() {
  return (
    <svg className="btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function BackIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M19 12H5m6-5-5 5 5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export default function BikeDetail() {
  const { slug } = useParams()
  const bike = getBikeBySlug(slug)
  const [selectedColor, setSelectedColor] = useState(0)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [slug])

  useEffect(() => {
    setSelectedColor(0)
  }, [slug])

  if (!bike) {
    return (
      <div className="app detail-page">
        <header className="site-header site-header--solid">
          <div className="container header-inner">
            <Link className="brand" to="/" aria-label="Trang chủ Apex">
              <span className="brand-mark" aria-hidden="true">
                <span className="brand-mark-line" />
                <span className="brand-mark-line" />
              </span>
              <span className="brand-wordmark">APEX</span>
            </Link>
            <Link className="header-cta" to="/">
              <BackIcon />
              <span>Về trang chủ</span>
            </Link>
          </div>
        </header>
        <main className="detail-not-found">
          <div className="container detail-not-found-inner">
            <p className="section-label"><span>Không tìm thấy</span></p>
            <h1 className="section-title">Mẫu xe <span className="text-outline">không tồn tại.</span></h1>
            <p className="detail-lead">Mẫu xe bạn tìm không có trong danh sách hiện tại.</p>
            <Link className="btn-primary" to="/">
              <BackIcon />
              <span>Quay lại trang chủ</span>
            </Link>
          </div>
        </main>
      </div>
    )
  }

  const otherBikes = BIKES.filter((b) => b.slug !== bike.slug)
  const activeColor = bike.colors?.[selectedColor] || bike.colors?.[0]

  return (
    <div className="app detail-page">
      <header className="site-header site-header--solid">
        <div className="container header-inner">
          <Link className="brand" to="/" aria-label="Trang chủ Apex">
            <span className="brand-mark" aria-hidden="true">
              <span className="brand-mark-line" />
              <span className="brand-mark-line" />
            </span>
            <span className="brand-wordmark">APEX</span>
          </Link>

          <nav className="main-nav" aria-label="Điều hướng">
            <ul className="nav-list">
              <li><Link className="nav-link" to="/#models">Mẫu xe</Link></li>
              <li><Link className="nav-link" to="/">Trang chủ</Link></li>
            </ul>
          </nav>

          <a className="header-cta" href="#booking">
            <span>Đặt lịch lái thử</span>
            <ArrowIcon />
          </a>
        </div>
      </header>

      <main>
        <section className="detail-hero" aria-label={`Chi tiết ${bike.name}`}>
          <div className="detail-hero-bg" aria-hidden="true">
            <img className="detail-hero-image" src={bike.image} alt="" fetchPriority="high" decoding="async" />
            <div className="detail-hero-overlay" />
            <div className="detail-hero-glow" style={activeColor ? { background: `radial-gradient(circle, ${activeColor.value}66 0%, ${activeColor.value}22 32%, ${activeColor.value}00 70%)` } : undefined} />
          </div>

          <div className="container detail-hero-inner">
            <div className="detail-hero-top">
              <Link className="detail-back" to="/">
                <BackIcon />
                <span>Quay lại</span>
              </Link>
              <p className="hero-index" aria-hidden="true">APEX / {bike.tag}</p>
            </div>

            <div className="detail-hero-content">
              <p className="section-label hero-eyebrow">
                <span>{bike.tag}</span>
              </p>
              <p className="hero-kicker">Mô tô thể thao APEX</p>
              <h1 className="detail-title">
                <span className="detail-title-main">{bike.name.split(' ')[0]}</span>
                <span className="detail-title-sub">{bike.name.split(' ').slice(1).join(' ') || 'Series'}</span>
              </h1>
              <p className="detail-lead">{bike.intro}</p>

              <div className="detail-hero-actions">
                <a className="btn-primary btn-primary--red" href="#booking">
                  <span>Đặt lịch lái thử</span>
                  <ArrowIcon />
                </a>
                <div className="detail-price">
                  <span className="detail-price-label">Giá từ</span>
                  <span className="detail-price-value">{bike.price}</span>
                </div>
              </div>
            </div>

            <div className="detail-quick-specs">
              {bike.specs.slice(0, 4).map((spec) => (
                <div className="detail-quick-spec" key={spec.label}>
                  <p className="detail-quick-spec-value">{spec.value}</p>
                  <p className="detail-quick-spec-label">{spec.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="detail-specs section" aria-labelledby="specs-heading">
          <div className="container detail-specs-inner">
            <div className="detail-specs-head">
              <div>
                <p className="section-label"><span>Thông số kỹ thuật</span></p>
                <h2 className="section-title" id="specs-heading">
                  Sức mạnh
                  <br />
                  <span className="text-outline">trong từng con số.</span>
                </h2>
              </div>
              <p className="section-lead">
                Mọi thông số của {bike.name} đều phục vụ cho một trải nghiệm lái thuần khiết và chính xác.
              </p>
            </div>

            <div className="detail-specs-grid">
              {bike.specs.map((spec) => (
                <div className="detail-spec-item" key={spec.label}>
                  <p className="detail-spec-label">{spec.label}</p>
                  <p className="detail-spec-value">{spec.value}</p>
                </div>
              ))}
            </div>
            <p className="detail-price-note">{bike.priceNote}</p>
          </div>
        </section>

        <section className="detail-colors section" aria-labelledby="colors-heading">
          <div className="container detail-colors-inner">
            <div className="detail-colors-content">
              <p className="section-label"><span>Màu xe</span></p>
              <h2 className="section-title" id="colors-heading">
                Chọn sắc thái
                <br />
                <span className="text-outline">của bạn.</span>
              </h2>
              <p className="detail-lead detail-colors-lead">
                Mỗi màu sắc là một cá tính. Chọn phiên bản phù hợp với phong cách lái của bạn.
              </p>

              <div className="color-picker" role="radiogroup" aria-label="Chọn màu xe">
                {bike.colors.map((color, index) => (
                  <button
                    key={color.name}
                    type="button"
                    className={`color-swatch ${selectedColor === index ? 'is-active' : ''}`}
                    aria-pressed={selectedColor === index}
                    aria-label={`Màu ${color.name}`}
                    onClick={() => setSelectedColor(index)}
                  >
                    <span className="color-swatch-dot" style={{ backgroundColor: color.value }}>
                      <span className="color-swatch-dot-inner" />
                    </span>
                    <span className="color-swatch-name">{color.name}</span>
                  </button>
                ))}
              </div>

              <div className="color-selected">
                <p className="color-selected-label">Màu đang chọn</p>
                <p className="color-selected-name">{activeColor?.name}</p>
                <p className="color-selected-note">{activeColor?.note}</p>
              </div>
            </div>

            <div className="detail-colors-preview">
              <div className="detail-colors-frame">
                <img src={bike.image} alt={bike.alt} className="detail-colors-image" loading="lazy" decoding="async" />
                <div className="detail-colors-overlay" aria-hidden="true" />
                <div className="detail-colors-badge">
                  <span className="detail-colors-badge-dot" style={{ backgroundColor: activeColor?.value }} aria-hidden="true" />
                  <span>{activeColor?.name}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="detail-gallery section" aria-labelledby="detail-gallery-heading">
          <div className="container">
            <div className="section-head section-head--row">
              <div>
                <p className="section-label"><span>Gallery {bike.name}</span></p>
                <h2 className="section-title" id="detail-gallery-heading">
                  Chi tiết
                  <br />
                  <span className="text-outline">từng góc cạnh.</span>
                </h2>
              </div>
            </div>

            <div className="detail-gallery-grid">
              {bike.gallery.map((item, index) => (
                <figure className={`detail-gallery-item ${index === 0 ? 'detail-gallery-item--wide' : ''}`} key={item.label}>
                  <div className="detail-gallery-media">
                    <img className="detail-gallery-image" src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                    <div className="detail-gallery-overlay" aria-hidden="true" />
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

        <section className="detail-highlights section" aria-labelledby="highlights-heading">
          <div className="container detail-highlights-inner">
            <div className="detail-highlights-media">
              <div className="detail-highlights-frame">
                <img src={bike.gallery?.[1]?.src || bike.image} alt={bike.alt} className="detail-highlights-image" loading="lazy" decoding="async" />
              </div>
            </div>
            <div className="detail-highlights-content">
              <p className="section-label"><span>Điểm nổi bật</span></p>
              <h2 className="section-title" id="highlights-heading">
                Tạo ra để
                <br />
                <span className="text-red">dẫn đầu.</span>
              </h2>
              <div className="detail-highlight-list">
                {bike.highlights.map((item, index) => (
                  <div className="detail-highlight-item" key={item}>
                    <span className="detail-highlight-number">0{index + 1}</span>
                    <p className="detail-highlight-text">{item}</p>
                  </div>
                ))}
              </div>
              <a className="btn-primary" href="#booking">
                <span>Đặt lịch lái thử mẫu này</span>
                <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        <section className="booking section" id="booking" aria-labelledby="booking-heading">
          <div className="container booking-inner">
            <div className="booking-intro">
              <p className="section-label"><span>Đặt lịch lái thử</span></p>
              <h2 className="section-title" id="booking-heading">
                Cầm lái
                <br />
                <span className="text-red">{bike.name}.</span>
              </h2>
              <p className="detail-lead">
                Để lại thông tin, đội ngũ APEX sẽ liên hệ xác nhận lịch lái thử phù hợp với bạn.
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
              <BookingForm bikes={BIKES} defaultBike={bike.name} selectedColorName={activeColor?.name} />
            </div>
          </div>
        </section>

        <section className="detail-others section" aria-labelledby="others-heading">
          <div className="container">
            <div className="section-head section-head--row">
              <div>
                <p className="section-label"><span>Mẫu xe khác</span></p>
                <h2 className="section-title" id="others-heading">Khám phá thêm.</h2>
              </div>
              <Link className="link-arrow" to="/">
                <span>Về trang chủ</span>
                <ArrowIcon />
              </Link>
            </div>
            <div className="detail-others-grid">
              {otherBikes.map((item) => (
                <Link className="detail-other-card" to={`/mau-xe/${item.slug}`} key={item.slug}>
                  <div className="detail-other-media">
                    <img src={item.image} alt={item.alt} className="detail-other-image" loading="lazy" decoding="async" />
                    <div className="detail-other-overlay" aria-hidden="true" />
                  </div>
                  <div className="detail-other-body">
                    <div>
                      <p className="detail-other-tag">{item.tag}</p>
                      <h3 className="detail-other-name">{item.name}</h3>
                    </div>
                    <span className="detail-other-arrow" aria-hidden="true"><ArrowIcon /></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-bottom footer-bottom--detail">
            <p className="footer-copy">&copy; 2026 APEX Motorcycles. Bảo lưu mọi quyền.</p>
            <Link className="footer-link" to="/">Quay lại trang chủ</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
