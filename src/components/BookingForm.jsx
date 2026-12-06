import { useEffect, useMemo, useState } from 'react'

function ArrowIcon() {
  return (
    <svg className="btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export default function BookingForm({ bikes, defaultBike, selectedColorName }) {
  const initial = useMemo(
    () => ({
      name: '',
      phone: '',
      email: '',
      model: defaultBike || bikes[0]?.name || '',
      date: '',
      note: '',
    }),
    [defaultBike, bikes],
  )

  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  useEffect(() => {
    setForm((prev) => ({ ...prev, model: defaultBike || bikes[0]?.name || '' }))
    setSubmitted(null)
    setErrors({})
  }, [defaultBike, bikes])

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Vui lòng nhập họ tên.'
    if (!form.phone.trim()) next.phone = 'Vui lòng nhập số điện thoại.'
    else if (!/^[0-9+()\-\s]{8,20}$/.test(form.phone.trim())) next.phone = 'Số điện thoại chưa đúng định dạng.'
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Email chưa đúng định dạng.'
    if (!form.model) next.model = 'Vui lòng chọn mẫu xe.'
    return next
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const next = validate()
    if (Object.keys(next).length > 0) {
      setErrors(next)
      return
    }
    setSubmitted({
      ...form,
      color: selectedColorName || 'Chưa chọn',
    })
  }

  const mailto = useMemo(() => {
    const model = submitted?.model || form.model
    const color = selectedColorName || 'Chưa chọn'
    const subject = encodeURIComponent(`Đặt lịch lái thử ${model} - APEX`)
    const body = encodeURIComponent(
      `Họ tên: ${form.name}\nSố điện thoại: ${form.phone}\nEmail: ${form.email || '(không cung cấp)'}\nMẫu xe: ${model}\nMàu quan tâm: ${color}\nNgày mong muốn: ${form.date || '(chưa chọn)'}\nGhi chú: ${form.note || '(không có)'}\n`,
    )
    return `mailto:hello@apex-moto.com?subject=${subject}&body=${body}`
  }, [form, selectedColorName, submitted])

  if (submitted) {
    return (
      <div className="booking-success" aria-live="polite">
        <p className="booking-success-eyebrow">Đã ghi nhận thông tin</p>
        <h3 className="booking-success-title">Chúng tôi sẽ liên hệ sớm.</h3>
        <p className="booking-success-text">
          Cảm ơn <strong>{submitted.name}</strong>. Bạn đã đăng ký lái thử <strong>{submitted.model}</strong>
          {selectedColorName ? <> (màu {selectedColorName})</> : null}.
        </p>
        <p className="booking-success-note">
          * Đây là xác nhận trên giao diện (demo, chưa có backend). Bạn có thể gửi thông tin qua email để hoàn tất.
        </p>
        <div className="booking-success-actions">
          <a className="btn-primary btn-primary--red" href={mailto}>
            <span>Gửi qua email</span>
            <ArrowIcon />
          </a>
          <button
            type="button"
            className="btn-ghost booking-reset"
            onClick={() => {
              setSubmitted(null)
              setForm(initial)
              setErrors({})
            }}
          >
            <span className="btn-ghost-line" aria-hidden="true" />
            <span>Điền lại</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <form className="booking-form" onSubmit={onSubmit} noValidate>
      <div className="booking-form-grid">
        <div className="field">
          <label className="field-label" htmlFor={`booking-name-${defaultBike || 'home'}`}>Họ và tên <span className="field-required">*</span></label>
          <input className={`field-input ${errors.name ? 'is-error' : ''}`} id={`booking-name-${defaultBike || 'home'}`} name="name" type="text" autoComplete="name" value={form.name} onChange={onChange} placeholder="Nguyễn Văn A" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `booking-name-error-${defaultBike || 'home'}` : undefined} />
          {errors.name ? <p className="field-error" id={`booking-name-error-${defaultBike || 'home'}`} role="status">{errors.name}</p> : null}
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`booking-phone-${defaultBike || 'home'}`}>Số điện thoại <span className="field-required">*</span></label>
          <input className={`field-input ${errors.phone ? 'is-error' : ''}`} id={`booking-phone-${defaultBike || 'home'}`} name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={onChange} placeholder="0901 234 567" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? `booking-phone-error-${defaultBike || 'home'}` : undefined} />
          {errors.phone ? <p className="field-error" id={`booking-phone-error-${defaultBike || 'home'}`} role="status">{errors.phone}</p> : null}
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`booking-email-${defaultBike || 'home'}`}>Email</label>
          <input className={`field-input ${errors.email ? 'is-error' : ''}`} id={`booking-email-${defaultBike || 'home'}`} name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} placeholder="ban@email.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? `booking-email-error-${defaultBike || 'home'}` : undefined} />
          {errors.email ? <p className="field-error" id={`booking-email-error-${defaultBike || 'home'}`} role="status">{errors.email}</p> : null}
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`booking-model-${defaultBike || 'home'}`}>Mẫu xe <span className="field-required">*</span></label>
          <div className="field-select-wrap">
            <select className={`field-input field-select ${errors.model ? 'is-error' : ''}`} id={`booking-model-${defaultBike || 'home'}`} name="model" value={form.model} onChange={onChange} aria-invalid={Boolean(errors.model)}>
              {bikes.map((b) => (
                <option key={b.slug} value={b.name}>{b.name}</option>
              ))}
            </select>
          </div>
          {errors.model ? <p className="field-error" role="status">{errors.model}</p> : null}
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`booking-date-${defaultBike || 'home'}`}>Ngày mong muốn</label>
          <input className="field-input" id={`booking-date-${defaultBike || 'home'}`} name="date" type="date" value={form.date} onChange={onChange} />
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`booking-color-${defaultBike || 'home'}`}>Màu quan tâm</label>
          <input className="field-input" id={`booking-color-${defaultBike || 'home'}`} name="color" type="text" value={selectedColorName || 'Chưa chọn màu'} readOnly aria-readonly="true" />
        </div>

        <div className="field field--full">
          <label className="field-label" htmlFor={`booking-note-${defaultBike || 'home'}`}>Ghi chú</label>
          <textarea className="field-input field-textarea" id={`booking-note-${defaultBike || 'home'}`} name="note" rows={4} value={form.note} onChange={onChange} placeholder="Thời gian thuận tiện, câu hỏi bạn muốn tư vấn..." />
        </div>
      </div>

      <div className="booking-form-footer">
        <p className="booking-form-note">* Form demo (không có backend). Khi gửi, bạn sẽ nhận xác nhận và có thể chuyển tiếp qua email.</p>
        <button type="submit" className="btn-primary btn-primary--red booking-submit">
          <span>Gửi yêu cầu lái thử</span>
          <ArrowIcon />
        </button>
      </div>
    </form>
  )
}
