'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Compass, Heart, MapPin, Menu, Search, Sparkles, Ticket, X } from 'lucide-react'
import { TicketCheckoutModal } from '@/app/components/ticket-checkout-modal'

type TicketTier = { name: string; price: number; available: boolean }
type EventItem = { id: number; title: string; category: string; date: string; month: string; time: string; venue: string; address: string; city: string; price: string | null; image: string; description: string; tag?: string; ticketTiers?: TicketTier[] }

const events: EventItem[] = [
  { id: 7, title: 'JUNG IL WOO 20TH ANNIVERSARY FAN MEETING IN VIETNAM (STILL TOGETHER)', category: 'Fan meeting', date: '13', month: 'TH.12', time: '13:00', venue: 'New World Saigon - Grand Ballroom', address: '76, đường Lê Lai, Phường Bến Thành', city: 'Thành phố Hồ Chí Minh', price: '2.000.000', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-KHZBClRuYVQvpXD0YxcmmCgn56ugGS.png', description: 'Fan meeting kỷ niệm 20 năm của Jung Il Woo tại Thành phố Hồ Chí Minh.' },
  { id: 8, title: 'LIVE CONCERT — SKYNOTE THE REFLECTION DAY 2 · QUỐC THIÊN', category: 'Live concert', date: '29', month: 'TH.11', time: '16:30–20:00', venue: 'Trung tâm Triển lãm Việt Nam (VEC) · Sunset Zone', address: 'Đường Cầu Tứ Liên, Xã Đông Anh', city: 'Hà Nội', price: '880.000', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ZTAX8CO8EaqpdlVs0SpXeW0t3o9v3p.png', description: 'Quốc Thiên live concert · Special Day.', tag: 'Hết vé', ticketTiers: [{ name: 'SKYNOTE 1', price: 8800000, available: false }, { name: 'SKYNOTE 2', price: 8800000, available: false }, { name: 'SKYNOTE 3', price: 8800000, available: false }, { name: 'THIÊN THANH 1', price: 6800000, available: false }, { name: 'THIÊN THANH 2', price: 6800000, available: false }, { name: 'THIÊN THANH 3', price: 6800000, available: false }, ...Array.from({ length: 6 }, (_, index) => ({ name: `THIÊN NGỌC ${index + 1}`, price: 4600000, available: false })), ...Array.from({ length: 6 }, (_, index) => ({ name: `THIÊN KIM ${index + 1}`, price: 3300000, available: false }))] },
  { id: 9, title: 'HÀ ANH TUẤN EXCLUSIVE CONCERT — CIRCUS OF FRIENDS', category: 'Live concert', date: '17', month: 'TH.12', time: '20:00–22:00', venue: 'Rạp xiếc và Biểu diễn đa năng Phú Thọ', address: 'Đường Lữ Gia, Phường Phú Thọ', city: 'Thành phố Hồ Chí Minh', price: '1.200.000', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-3xboKslD6tnoXhQfJwHZm8ON5uJonw.png', description: 'Hà Anh Tuấn Exclusive Concert.', tag: 'Hết vé', ticketTiers: Array.from({ length: 8 }, (_, index) => ({ name: `HAT20-V${index + 1}`, price: 5200000, available: false })) },
  { id: 10, title: '[BẾN THÀNH] ĐÊM NHẠC PHAN MẠNH QUỲNH — BÙI LAN HƯƠNG', category: 'Live concert', date: '04', month: 'TH.12', time: '20:00–22:00', venue: 'Lầu 3, Nhà hát Bến Thành', address: 'Số 6 Mạc Đĩnh Chi, Phường Sài Gòn', city: 'Thành phố Hồ Chí Minh', price: '300.000', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ZvuXBIRe2S1F8UHzsWgxAexeou1DbH.png', description: 'Đêm nhạc với Bùi Lan Hương và Phan Mạnh Quỳnh.', ticketTiers: [{ name: 'Phụ thu Super Star', price: 2200000, available: false }, { name: 'Phụ thu Bến Thành', price: 1800000, available: true }, { name: 'Phụ thu Tân Định', price: 1400000, available: true }, { name: 'Phụ thu An Đông', price: 1000000, available: true }, { name: 'Phụ thu Bình Tây 1', price: 700000, available: true }, { name: 'Phụ thu Bình Tây 2', price: 300000, available: false }] },
  { id: 11, title: '[HẢI PHÒNG] SÓNG NHẠC VOL.06 — DÀNH CHO EM', category: 'Live concert', date: '12', month: 'TH.12', time: '20:00', venue: 'Nhà hát Hoa Phượng', address: 'Trung tâm Hội nghị - Biểu diễn TP Hải Phòng', city: 'Hải Phòng', price: '500.000', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-8SopEkvpFvuwAGbIkExokh9rdT2RIJ.png', description: 'Đêm nhạc với Đinh Mạnh Ninh, Hoàng Tôn, 24K Band và nhóm bè TuTi.', ticketTiers: [{ name: 'VIP 1', price: 3000000, available: true }, { name: 'VIP 2', price: 2300000, available: true }, { name: 'VIP 3', price: 1500000, available: true }, { name: 'VIP 4', price: 1000000, available: true }, { name: 'VIP 5', price: 700000, available: true }, { name: 'VIP 6', price: 500000, available: true }] },
  { id: 12, title: 'LIVESHOW HỒ VĂN CƯỜNG: BƯỚC', category: 'Liveshow', date: '28', month: 'TH.11', time: '19:00–22:00', venue: 'Lầu 1, Nhà hát Bến Thành', address: 'Số 6 Mạc Đĩnh Chi, Phường Sài Gòn', city: 'Thành phố Hồ Chí Minh', price: '800.000', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ZdUlvHd6hE6hxdaCbhl1Jce3ZO5pSd.png', description: 'Liveshow kỷ niệm 10 năm ca hát của Hồ Văn Cường.', tag: 'Hết vé', ticketTiers: [{ name: 'Bà Năm (left)', price: 3200000, available: false }, { name: 'Bà Năm (right)', price: 3200000, available: false }, ...['L1', 'L2', 'R1', 'R2', 'L3', 'R3'].map(seat => ({ name: `Trời Theo Con Nước (${seat})`, price: 2800000, available: false })), ...['L1', 'L2', 'L3', 'R1', 'R2'].map(seat => ({ name: `Về Miền Tây (${seat})`, price: 2100000, available: false }))] },
  { id: 13, title: '[TP.HCM] NHỮNG THÀNH PHỐ MƠ MÀNG YEAR END 2026', category: 'Festival', date: '12', month: 'TH.12', time: '16:00–22:30', venue: 'Trung tâm Hội chợ & Triển lãm Sài Gòn (SECC)', address: 'Số 799 Nguyễn Văn Linh, Phường Tân Mỹ', city: 'Thành phố Hồ Chí Minh', price: '499.000', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-CXMLV8lCGqG8Ps919gMb6Imk7lBXYc.png', description: 'Lễ hội âm nhạc với nhiều nghệ sĩ và ban nhạc.', ticketTiers: [{ name: 'General Ticket (Final Round)', price: 899000, available: true }, { name: 'General Ticket (Opening Round)', price: 499000, available: false }, { name: 'General Ticket (Spotlight Round)', price: 755000, available: false }] },
  { id: 14, title: 'PLAYLEAGUE — LET THE BEAT DROP!', category: 'Gaming', date: '12–13', month: 'TH.12', time: '15:00 ngày 12/12–22:30 ngày 13/12', venue: 'PlayLeague', address: '181 Trường Văn Bang, Phường Cát Lái', city: 'Thành phố Hồ Chí Minh', price: '299.000', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-2yeCcBCVUql4FIsLgQGyowZFNQ9fcs.png', description: 'Sự kiện Play League · LEC: The Bear Drop!', ticketTiers: [{ name: 'Challenger', price: 999000, available: true }, { name: 'Rookie Left', price: 299000, available: true }, { name: 'Rookie Right', price: 299000, available: true }] },
  { id: 15, title: 'THE KHANG SHOW: THANH XUÂN RỰC RỠ', category: 'Live concert', date: '05', month: 'TH.12', time: '19:30–22:30', venue: 'Space Above – Thiskyhall', address: 'Số 10 Mai Chí Thọ, Khu đô thị Sala, Phường An Khánh', city: 'Thành phố Hồ Chí Minh', price: '1.500.000', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-XBwUckFrlxvpwGmW6LL8EgDHs6ff4X.png', description: 'Một đêm nhạc với nhiều cung bậc cảm xúc.', ticketTiers: [...Array.from({ length: 5 }, (_, index) => ({ name: `SWP-${index + 1}`, price: 4000000, available: true })), ...Array.from({ length: 5 }, (_, index) => ({ name: `VIP-${index + 1}`, price: 3000000, available: true })), ...Array.from({ length: 5 }, (_, index) => ({ name: `KHU A-${index + 1}`, price: 2000000, available: true })), ...Array.from({ length: 5 }, (_, index) => ({ name: `KHU B-${index + 1}`, price: 1500000, available: true }))] },
  { id: 16, title: 'K.O EP SOLO DEBUT SHOWCASE — GIẤC QUAN THỨ SÁU', category: 'Showcase', date: '12', month: 'TH.12', time: '18:30–21:00', venue: 'The Ants Studio', address: '03 Đường Đông Tây 1, Khu Phố 5, Phường Bình Trưng', city: 'Thành phố Hồ Chí Minh', price: '600.000', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wasVPzBCRdjw1dwE6g5zDX9BkbEAHw.png', description: 'Showcase solo debut EP của K.O. Poster ghi thời gian mở bán vé là 14:00 ngày 14/11/2026.', tag: 'Hết vé', ticketTiers: [{ name: 'Nữ Vương 1', price: 3300000, available: false }, { name: 'Nữ Vương 2', price: 3300000, available: false }, { name: 'Công Chúa 1', price: 2000000, available: false }, { name: 'Công Chúa 2', price: 2000000, available: false }, { name: 'Công Tước 1', price: 1000000, available: false }, { name: 'Công Tước 2', price: 1000000, available: false }, { name: 'Bá Tước 1', price: 600000, available: false }, { name: 'Bá Tước 2', price: 600000, available: false }] },
  { id: 17, title: 'VIỆT NAM BỪNG SÁNG', category: 'Trải nghiệm', date: '—', month: 'Chưa có ngày', time: '12:00–13:20', venue: 'Địa điểm chưa được ghi trên poster', address: '', city: 'Việt Nam', price: null, image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dfOzSnogjdMLfVqzcaKB6K2J0vBvjY.png', description: 'Chương trình trải nghiệm văn hóa Việt Nam, thời lượng khoảng 80 phút.' },
  { id: 18, title: 'PAYBACK THE SERIES — FIRST FAN MEETING IN VIETNAM', category: 'Fan meeting', date: '05', month: 'TH.12', time: '14:00–16:00', venue: 'Nhà hát Bến Thành', address: 'Số 6 Mạc Đĩnh Chi', city: 'Thành phố Hồ Chí Minh', price: '2.300.000', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-oeIvOmAfoyRyiL6syiDBYTsUdEZQmH.png', description: 'Buổi fan meeting đầu tiên tại Việt Nam của PAYBACK THE SERIES.', ticketTiers: [{ name: 'VIP 1', price: 6000000, available: false }, { name: 'VIP 2', price: 6000000, available: false }, { name: 'VIP 3', price: 6000000, available: false }, { name: 'VIP 4', price: 6000000, available: true }, { name: 'Zone A1', price: 3700000, available: false }, { name: 'Zone A2', price: 3700000, available: false }] }
]
const categories = ['Tất cả', ...new Set(events.map(event => event.category))]
const heroDisplayTitles: Record<number, string> = {
  7: 'Jung Il Woo: Still Together',
  13: 'Những Thành Phố Mơ Màng',
  14: 'PlayLeague: Let the Beat Drop',
  18: 'Payback: First Fan Meeting',
  11: 'Sóng Nhạc Vol.06',
  15: 'The Khang Show: Thanh Xuân Rực Rỡ',
}
const weeklyEventTitles: Record<number, string> = {
  13: 'Những Thành Phố Mơ Màng',
  8: 'SKYNOTE · Quốc Thiên',
  9: 'Hà Anh Tuấn · Circus of Friends',
  15: 'The Khang Show',
  11: 'Sóng Nhạc Vol.06',
  10: 'Đêm nhạc Phan Mạnh Quỳnh',
}

function HostEventModal({ onClose }: { onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false)
  return <div className="modal-backdrop" onMouseDown={keyboardEvent => { if (keyboardEvent.target === keyboardEvent.currentTarget) onClose() }}><section className="ticket-modal host-modal" role="dialog" aria-modal="true" aria-labelledby="host-modal-title"><button className="modal-close" onClick={onClose} aria-label="Đóng cửa sổ"><X size={20} /></button>{submitted ? <div className="order-confirmation"><span className="confirmation-check"><Check size={28} /></span><h2>Cảm ơn bạn đã quan tâm!</h2><p>FlashTicket rất mong được đồng hành cùng sự kiện của bạn.</p><button className="button-primary modal-submit" onClick={onClose}>Đóng</button></div> : <><span className="modal-eyebrow">DÀNH CHO NHÀ TỔ CHỨC</span><h2 id="host-modal-title">Đưa sự kiện lên FlashTicket</h2><p className="modal-event-name">Để lại thông tin cơ bản để xem trước luồng đăng sự kiện.</p><form onSubmit={submitEvent => { submitEvent.preventDefault(); setSubmitted(true) }}><label className="buyer-field">Tên sự kiện<input placeholder="Tên chương trình của bạn" required /></label><label className="buyer-field">Email liên hệ<input type="email" placeholder="ban@email.com" required /></label><label className="buyer-field">Thành phố<select defaultValue="TP. Hồ Chí Minh"><option>TP. Hồ Chí Minh</option><option>Hà Nội</option><option>Đà Nẵng</option></select></label><button className="button-primary modal-submit" type="submit">Gửi yêu cầu <ArrowRight size={16} /></button></form></>}</section></div>
}

function HeroCountdown({ event }: { event: EventItem }) {
  const [remainingMs, setRemainingMs] = useState<number | null>(null)
  const day = Number(event.date.match(/\d+/)?.[0])
  const month = Number(event.month.match(/\d+/)?.[0])
  const [hour = '0', minute = '0'] = event.time.match(/\d{1,2}:\d{2}/)?.[0]?.split(':') ?? []
  const targetTime = day && month ? Date.UTC(2026, month - 1, day, Number(hour) - 7, Number(minute)) : null

  useEffect(() => {
    if (targetTime === null) return
    const updateCountdown = () => setRemainingMs(Math.max(0, targetTime - Date.now()))
    updateCountdown()
    const interval = window.setInterval(updateCountdown, 1000)
    return () => window.clearInterval(interval)
  }, [targetTime])

  const totalSeconds = Math.floor((remainingMs ?? 0) / 1000)
  const units = [
    { value: Math.floor(totalSeconds / 86400), label: 'NGÀY' },
    { value: Math.floor((totalSeconds % 86400) / 3600), label: 'GIỜ' },
    { value: Math.floor((totalSeconds % 3600) / 60), label: 'PHÚT' },
    { value: totalSeconds % 60, label: 'GIÂY' },
  ]

  return <div className="hero-countdown" role="timer" aria-live="off" aria-label="Đồng hồ đếm ngược đến giờ bắt đầu sự kiện">
    <span className="hero-countdown-label">ĐẾM NGƯỢC ĐẾN GIỜ DIỄN</span>
    {remainingMs === 0 ? <strong className="hero-countdown-started">SỰ KIỆN ĐÃ BẮT ĐẦU</strong> : <div className="hero-countdown-units">{units.map(unit => <span className="hero-countdown-unit" key={unit.label}><strong>{String(unit.value).padStart(2, '0')}</strong><small>{unit.label}</small></span>)}</div>}
  </div>
}

function EventCard({ event, saved, onSave, onChoose }: { event: EventItem; saved: boolean; onSave: (id: number) => void; onChoose: (event: EventItem) => void }) {
  return <article className="event-card">
    <div className="event-image-wrap"><img className="event-image" src={event.image} alt={`Poster sự kiện ${event.title}`} /><div className="date-stamp"><b>{event.date}</b><span>{event.month}</span></div>{event.tag && <span className={`event-tag ${event.tag === 'Sắp hết vé' ? 'tag-red' : ''}`}>{event.tag}</span>}<button className={`save-button ${saved ? 'saved' : ''}`} onClick={() => onSave(event.id)} aria-label={saved ? 'Bỏ lưu sự kiện' : 'Lưu sự kiện'} aria-pressed={saved}><Heart size={18} fill={saved ? 'currentColor' : 'none'} /></button></div>
    <div className="event-info"><span className="event-category">{event.category}</span><h3>{event.title}</h3><p><MapPin size={15} />{event.venue} · {event.city}</p><div className="event-bottom"><strong>{event.price ? `Từ ${event.price}đ` : 'Giá vé đang cập nhật'}</strong><button className="text-link" onClick={() => onChoose(event)}>{event.price ? 'Chọn vé' : 'Chi tiết'} <ArrowRight size={16} /></button></div></div>
  </article>
}

export default function Page() {
  const [activeCategory, setActiveCategory] = useState('Tất cả')
  const [query, setQuery] = useState('')
  const [city, setCity] = useState('Toàn quốc')
  const [saved, setSaved] = useState<number[]>([])
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null)
  const [hostModalOpen, setHostModalOpen] = useState(false)
  const [heroIndex, setHeroIndex] = useState(0)
  const touchStartX = useRef<number | null>(null)
  const heroSlideIds = [7, 13, 14, 11, 15] as const
  const heroSlides = heroSlideIds.map(id => events.find(event => event.id === id)).filter((event): event is EventItem => Boolean(event))
  const heroEvent = heroSlides[heroIndex]
  const filteredEvents = useMemo(() => events.filter(event => (activeCategory === 'Tất cả' || event.category === activeCategory) && (city === 'Toàn quốc' || event.city === city) && `${event.title} ${event.category} ${event.venue} ${event.city}`.toLowerCase().includes(query.toLowerCase())), [activeCategory, city, query])
  const choose = (event: EventItem) => setSelectedEvent(event)
  const moveHero = (direction: number) => setHeroIndex(current => (current + direction + heroSlides.length) % heroSlides.length)
  const toggleSave = (id: number) => setSaved(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])

  return <main>
    <div className="topbar"><div className="container topbar-inner"><span><span className="live-dot" />Sân khấu đang lên đèn</span><span>Gọi hỗ trợ <a href="tel:1900636888">1900 636 888</a></span></div></div>
    <header className="site-header"><div className="container nav-inner"><a href="#home" className="brand" aria-label="FlashTicket — trang chủ">FlashTicket</a><nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Điều hướng chính"><a href="#events" onClick={() => setMenuOpen(false)}>Khám phá</a><a href="#events" onClick={() => { setActiveCategory('Tất cả'); setMenuOpen(false) }}>Sự kiện</a><a href="#about" onClick={() => setMenuOpen(false)}>Về chúng tôi</a></nav><div className="nav-actions"><label className="city-select-label"><MapPin size={16} /><select className="city-select" aria-label="Chọn thành phố" value={city} onChange={changeEvent => setCity(changeEvent.target.value)}><option>Toàn quốc</option><option>Thành phố Hồ Chí Minh</option><option>Hà Nội</option><option>Hải Phòng</option><option>Việt Nam</option></select><ChevronDown size={15} /></label><button className="host-button" onClick={() => setHostModalOpen(true)}>Tổ chức sự kiện <ArrowRight size={16} /></button><button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}>{menuOpen ? <X /> : <Menu />}</button></div></div></header>

    <section className="hero" id="home" aria-label="Sự kiện nổi bật" aria-roledescription="carousel">
      <div className="hero-aurora hero-aurora-one" aria-hidden="true" />
      <div className="hero-aurora hero-aurora-two" aria-hidden="true" />
      <div className="hero-visual-column">
        <div className={`hero-visual ${heroEvent.id === 7 ? 'hero-poster' : ''}`} key={heroEvent.id} onTouchStart={event => { touchStartX.current = event.touches[0]?.clientX ?? null }} onTouchEnd={event => { const start = touchStartX.current; const end = event.changedTouches[0]?.clientX; touchStartX.current = null; if (start !== null && end !== undefined && Math.abs(end - start) > 44) moveHero(end < start ? 1 : -1) }}>
          <img className="hero-poster-image" src={heroEvent.image} alt={`Hình ảnh sự kiện ${heroEvent.title}`} />
          <div className="hero-visual-shade" />
          <div className="hero-floating-card"><span><Sparkles size={14} /> KHOẢNH KHẮC ĐANG CHỜ</span><b>{heroEvent.date} <small>{heroEvent.month}.2026</small></b><i>{heroEvent.city}</i></div>
          <div className="hero-image-controls"><button onClick={() => moveHero(-1)} aria-label="Sự kiện nổi bật trước"><ChevronLeft size={19} /></button><span>0{heroIndex + 1}<i> / </i>0{heroSlides.length}</span><button onClick={() => moveHero(1)} aria-label="Sự kiện nổi bật tiếp theo"><ChevronRight size={19} /></button></div>
        </div>
        <HeroCountdown event={heroEvent} />
      </div>
      <div className="container hero-content">
        <div className="hero-copy" aria-live="polite">
          <span className="eyebrow"><span className="live-dot" />SỰ KIỆN ĐƯỢC MONG CHỜ</span>
          <div className="hero-title-lockup"><span className="hero-edition"><Sparkles size={14} /> {heroEvent.category} · LIVE MOMENT</span><h1>{heroDisplayTitles[heroEvent.id] ?? heroEvent.title}</h1></div>
          <p>{heroEvent.description}</p>
          <div className="hero-meta"><span><CalendarDays size={16} /> {heroEvent.time} · {heroEvent.date}.{heroEvent.month.slice(-2)}.2026</span><span><MapPin size={16} /> {heroEvent.venue}</span><span>{heroEvent.address ? `${heroEvent.address} · ` : ''}{heroEvent.city}</span></div>
          <div className="hero-buttons"><button className="button-primary hero-cta" onClick={() => choose(heroEvent)}>{heroEvent.price ? 'Mua vé ngay' : 'Xem chi tiết'} <ArrowRight size={18} /></button><span className="hero-price">{heroEvent.price ? <>Từ <b>{heroEvent.price}đ</b></> : 'Giá vé đang cập nhật'}</span></div>
          <div className="hero-pagination" role="group" aria-label="Chọn sự kiện nổi bật">{heroSlides.map((slide, index) => <button key={slide.id} className={index === heroIndex ? 'active' : ''} aria-label={`Hiển thị ${heroDisplayTitles[slide.id] ?? slide.title}`} aria-pressed={index === heroIndex} onClick={() => setHeroIndex(index)} />)}</div>
        </div>
        <div className="hero-bottom"><span><span className="hero-bottom-dot" />{heroEvent.city.toUpperCase()} <i>•</i> {heroEvent.date}.{heroEvent.month.slice(-2)}.2026</span><span>MỘT ĐÊM DUY NHẤT. MỘT KÝ ỨC DÀI LÂU.</span></div>
      </div>
    </section>

    <div className="container urgency-wrap"><div className="urgency"><div className="urgency-left"><span className="urgency-icon"><CalendarDays size={19} /></span><div><b>{heroEvent.time} · {heroEvent.date}.{heroEvent.month.slice(-2)}.2026</b><span>{heroEvent.venue}{heroEvent.address ? ` · ${heroEvent.address}` : ''} · {heroEvent.city}</span></div></div><button className="button-primary urgency-cta" onClick={() => choose(heroEvent)}>{heroEvent.price ? `Xem vé từ ${heroEvent.price}đ` : 'Xem chi tiết sự kiện'} <ArrowRight size={17} /></button></div></div>

    <section className="section events-section" id="events"><div className="container"><div className="section-heading"><div><span className="section-kicker">CHỌN CUỘC VUI CỦA BẠN</span><h2>Đang được <span>mong chờ</span></h2></div><a className="view-all" href="#events">Xem tất cả <ArrowRight size={17} /></a></div><div className="discovery-tools"><div className="category-list" role="tablist" aria-label="Lọc theo thể loại">{categories.map(category => <button key={category} role="tab" aria-selected={activeCategory === category} className={`category-chip ${activeCategory === category ? 'active' : ''}`} onClick={() => setActiveCategory(category)}>{category}</button>)}</div><label className="search-box"><Search size={18} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Tìm sự kiện, nghệ sĩ..." aria-label="Tìm sự kiện, nghệ sĩ" />{query && <button onClick={() => setQuery('')} aria-label="Xóa tìm kiếm"><X size={16} /></button>}</label></div><div className="events-grid">{filteredEvents.map(event => <EventCard key={event.id} event={event} saved={saved.includes(event.id)} onSave={toggleSave} onChoose={choose} />)}</div>{filteredEvents.length === 0 && <div className="empty-state"><Compass size={28} /><b>Chưa tìm thấy sự kiện phù hợp</b><span>Thử từ khóa hoặc bộ lọc khác nhé.</span></div>}</div></section>

    <section className="weekly-section" aria-labelledby="weekly-title"><div className="container"><div className="weekly-heading"><div><h2 id="weekly-title">Bán chạy tuần này</h2><p>Xếp hạng theo số vé bán ra trong 7 ngày.</p></div></div><div className="weekly-grid">{[13, 8, 9, 15, 11, 10].map(id => events.find(event => event.id === id)).filter((event): event is EventItem => Boolean(event)).map((event, index) => { const available = event.ticketTiers?.some(ticket => ticket.available) ?? Boolean(event.price); return <article className="weekly-card" key={event.id}><span className="weekly-rank">{index + 1}</span><img src={event.image} alt={`Poster ${event.title}`} /><div className="weekly-info"><h3>{weeklyEventTitles[event.id] ?? event.title}</h3><small>{event.date}/{event.month.slice(-2)} · {event.city}</small></div><button className="weekly-buy" onClick={() => choose(event)} disabled={!available}>{available ? 'Mua vé' : 'Hết vé'}</button></article>})}</div></div></section>

    <section className="feature-band" id="about"><div className="container feature-inner"><div><span className="section-kicker">ĐI CÙNG NHAU, VUI HƠN NHIỀU</span><h2>Một chiếc vé.<br /><span>Ngàn câu chuyện.</span></h2><p>Buổi hẹn đầu tiên, ban nhạc bạn chờ cả năm, hay một đêm chẳng cần lý do. FlashTicket giúp bạn tìm thấy điều đáng nhớ tiếp theo.</p><a className="feature-link" href="#events">Tìm cảm hứng của bạn <ArrowRight size={18} /></a></div><div className="feature-art"><div className="ticket-art"><div className="ticket-art-top"><span>FLASHTICKET · LIVE MOMENT</span><Ticket size={21} /></div><div className="ticket-art-title">MAKE<br />TONIGHT<br /><i>count.</i></div><div className="ticket-art-bottom"><span>YOUR NEXT<br />CORE MEMORY</span><div className="barcode"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div></div></div><span className="art-note">HẸN GẶP BẠN Ở HÀNG ĐẦU</span></div></div></section>


    <footer className="footer"><div className="container footer-inner"><a href="#home" className="brand" aria-label="FlashTicket — về đầu trang">FlashTicket</a><span>Gặp nhau ở nơi âm nhạc bắt đầu.</span><span>© 2026 FlashTicket. Đi vui, về kể.</span></div></footer>
    {selectedEvent && <TicketCheckoutModal key={selectedEvent.id} event={selectedEvent} onClose={() => setSelectedEvent(null)} />}
    {hostModalOpen && <HostEventModal onClose={() => setHostModalOpen(false)} />}
  </main>
}
