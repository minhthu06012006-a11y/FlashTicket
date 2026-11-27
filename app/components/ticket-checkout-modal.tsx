'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'

type TicketTier = { name: string; price: number; available: boolean }
type EventCheckoutDetails = {
  id: number
  title: string
  category?: string
  date: string
  month: string
  time: string
  venue: string
  address: string
  city: string
  price: string | null
  ticketTiers?: TicketTier[]
}

type TicketCheckoutModalProps = { event: EventCheckoutDetails; onClose: () => void }

const formatPrice = (price: number) => `${price.toLocaleString('vi-VN')}đ`
const formatDate = (event: EventCheckoutDetails) => event.month === 'Chưa có ngày' ? 'Ngày diễn chưa được công bố' : `${event.date}.${event.month.slice(-2)}.2026`

export function TicketCheckoutModal({ event, onClose }: TicketCheckoutModalProps) {
  const tickets = useMemo(() => {
    if (event.ticketTiers?.length) return event.ticketTiers
    if (!event.price) return []
    return [{ name: 'Vé vào cửa', price: Number(event.price.replaceAll('.', '')), available: true }]
  }, [event.price, event.ticketTiers])
  const availableTickets = tickets.filter(ticket => ticket.available)
  const [selectedTicket, setSelectedTicket] = useState(tickets.find(ticket => ticket.available)?.name ?? '')
  const [quantity, setQuantity] = useState(1)
  const [confirmed, setConfirmed] = useState(false)
  const [waitlistRegistered, setWaitlistRegistered] = useState(false)
  const [reference, setReference] = useState('')
  const [holdSeconds, setHoldSeconds] = useState(10 * 60)
  const dialogRef = useRef<HTMLElement>(null)
  const selectedTier = availableTickets.find(ticket => ticket.name === selectedTicket)
  const total = (selectedTier?.price ?? 0) * quantity

  useEffect(() => {
    const interval = window.setInterval(() => setHoldSeconds(seconds => Math.max(0, seconds - 1)), 1000)
    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const closeOnEscape = (keyboardEvent: KeyboardEvent) => {
      if (keyboardEvent.key === 'Escape') onClose()
    }
    dialogRef.current?.focus()
    document.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = ''
      previousFocus?.focus()
    }
  }, [onClose])

  const allSoldOut = tickets.length > 0 && availableTickets.length === 0
  const stageZones = availableTickets.slice(0, 6)

  return (
    <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
      <section ref={dialogRef} tabIndex={-1} className="ticket-modal checkout-modal" role="dialog" aria-modal="true" aria-labelledby="ticket-modal-title">
        <button className="modal-close" onClick={onClose} aria-label="Đóng cửa sổ"><X size={20} /></button>
        {confirmed ? (
          <div className="order-confirmation" role="status" aria-live="polite">
            <span className="confirmation-check"><Check size={28} /></span>
            <span className="modal-eyebrow">FLASHTICKET · ĐƠN ĐẶT VÉ</span>
            <h2 id="ticket-modal-title">Đặt chỗ thành công!</h2>
            <p>Đơn đặt chỗ cho <b>{event.title}</b> đã được tạo. Mã đặt chỗ giúp bạn tiện theo dõi thông tin đơn hàng.</p>
            <div className="order-reference">MÃ ĐẶT CHỖ <b>{reference}</b></div>
            <div className="confirmation-details"><span>{selectedTier?.name} × {quantity}</span><strong>{formatPrice(total)}</strong></div>
            <button className="button-primary modal-submit" onClick={onClose}>Quay lại khám phá <ArrowRight size={16} /></button>
          </div>
        ) : waitlistRegistered ? (
          <div className="order-confirmation" role="status" aria-live="polite">
            <span className="confirmation-check"><Check size={28} /></span>
            <span className="modal-eyebrow">FLASHTICKET · DANH SÁCH CHỜ</span>
            <h2>Đã ghi nhận quan tâm</h2>
            <p>Cảm ơn bạn đã quan tâm đến <b>{event.title}</b>. FlashTicket sẽ cập nhật khi có thêm vé.</p>
            <button className="button-primary modal-submit" onClick={onClose}>Đóng</button>
          </div>
        ) : (
          <>
            <span className="modal-eyebrow">CHI TIẾT SỰ KIỆN · {event.category ?? 'VÉ SỰ KIỆN'}</span>
            <h2 id="ticket-modal-title">{event.title}</h2>
            <p className="modal-event-name">{event.time} · {formatDate(event)} · {event.venue}{event.address ? ` · ${event.address}` : ''} · {event.city}</p>
            {allSoldOut ? (
              <>
                <div className="sold-out-notice"><b>Sự kiện đã hết vé</b><span>Các hạng vé trong thông tin bạn cung cấp hiện đều được đánh dấu hết vé.</span></div>
                <fieldset className="ticket-types">
                  <legend>Hạng vé đã hết</legend>
                  {tickets.map(ticket => <div className="ticket-option unavailable" key={ticket.name}><span className="ticket-radio-mark" aria-hidden="true" /><span><b>{ticket.name}</b><small>Hết vé</small></span><strong>{formatPrice(ticket.price)}</strong></div>)}
                </fieldset>
                <form onSubmit={submitEvent => { submitEvent.preventDefault(); setWaitlistRegistered(true) }}>
                  <label className="buyer-field">Email nhận thông báo<input name="waitlistEmail" type="email" autoComplete="email" placeholder="ban@email.com" required /></label>
                  <button className="button-primary modal-submit" type="submit">Đăng ký nhận tin khi có vé <ArrowRight size={16} /></button>
                </form>
              </>
            ) : tickets.length === 0 ? (
                <div className="sold-out-notice"><b>Thông tin vé đang được cập nhật</b><span>Hạng vé và giá vé sẽ sớm được công bố. Vui lòng quay lại sau để cập nhật thông tin mới nhất.</span></div>
            ) : (
              <form onSubmit={submitEvent => {
                submitEvent.preventDefault()
                if (holdSeconds === 0) return
                setReference(`FT26-${String(event.id).padStart(2, '0')}-${Date.now().toString().slice(-6)}`)
                setConfirmed(true)
              }}>
                <div className={`checkout-countdown ${holdSeconds <= 60 ? 'checkout-countdown-urgent' : ''}`} role="timer" aria-live="off" aria-label="Thời gian hoàn tất đặt vé">
                  <span className="checkout-countdown-copy"><span className="checkout-countdown-indicator" aria-hidden="true" />{holdSeconds === 0 ? 'THỜI GIAN ĐẶT VÉ ĐÃ HẾT' : 'HOÀN TẤT ĐẶT VÉ TRONG'}</span>
                  <strong>{String(Math.floor(holdSeconds / 60)).padStart(2, '0')}:{String(holdSeconds % 60).padStart(2, '0')}</strong>
                </div>
                <section className="stage-picker" aria-label="Chọn khu vực sân khấu">
                  <div className="stage-picker-heading"><b>Chọn khu vực sân khấu</b><span>Chạm vào khu vực để chọn vé</span></div>
                  <div className="stage-layout">
                    <div className="stage-platform">SÂN KHẤU</div>
                    <div className="stage-zones">
                      {stageZones.map((ticket, index) => <button type="button" key={ticket.name} className={`stage-zone stage-zone-${index + 1} ${selectedTicket === ticket.name ? 'selected' : ''}`} aria-label={`Chọn ${ticket.name}, ${formatPrice(ticket.price)}`} aria-pressed={selectedTicket === ticket.name} onClick={() => { setSelectedTicket(ticket.name); setQuantity(1) }}><span>{ticket.name}</span><small>{formatPrice(ticket.price)} · Còn vé</small></button>)}
                    </div>
                  </div>
                </section>
                <fieldset className="ticket-types">
                  <legend>Hoặc chọn hạng vé</legend>
                  {tickets.map(ticket => (
                    <label className={`ticket-option ${selectedTicket === ticket.name ? 'selected' : ''} ${ticket.available ? '' : 'unavailable'}`} key={ticket.name}>
                      <input type="radio" name="ticketTier" value={ticket.name} checked={selectedTicket === ticket.name} disabled={!ticket.available} onChange={() => { setSelectedTicket(ticket.name); setQuantity(1) }} />
                      <span><b>{ticket.name}</b><small>{ticket.available ? 'Còn vé · Giá theo thông tin bạn cung cấp' : 'Hết vé'}</small></span>
                      <strong>{formatPrice(ticket.price)}</strong>
                    </label>
                  ))}
                </fieldset>
                {selectedTier && <>
                  <div className="quantity-row"><span>Số lượng vé <small>(tối đa 8 vé/đơn)</small></span><div className="quantity-control"><button type="button" onClick={() => setQuantity(current => Math.max(1, current - 1))} aria-label="Giảm số lượng">−</button><output aria-live="polite">{quantity}</output><button type="button" onClick={() => setQuantity(current => Math.min(8, current + 1))} aria-label="Tăng số lượng">+</button></div></div>
                  <div className="checkout-total"><span>Tạm tính · {quantity} vé</span><strong>{formatPrice(total)}</strong></div>
                  <label className="buyer-field">Họ và tên<input name="buyerName" autoComplete="name" placeholder="Nguyễn Minh Anh" required /></label>
                  <label className="buyer-field">Email nhận xác nhận<input name="buyerEmail" type="email" autoComplete="email" placeholder="ban@email.com" required /></label>
                  <label className="buyer-field">Số điện thoại<input name="buyerPhone" type="tel" autoComplete="tel" inputMode="tel" pattern="[0-9+() .-]{8,20}" placeholder="09xx xxx xxx" required /></label>
                  <fieldset className="payment-options"><legend>Phương thức thanh toán</legend><label><input type="radio" name="paymentMethod" value="card" defaultChecked /> Thẻ ngân hàng</label><label><input type="radio" name="paymentMethod" value="transfer" /> Chuyển khoản</label></fieldset>
                  <label className="terms-check"><input type="checkbox" required /> Tôi xác nhận thông tin đặt vé là chính xác.</label>
                  <button className="button-primary modal-submit" type="submit" disabled={holdSeconds === 0}>{holdSeconds === 0 ? 'Đã hết thời gian đặt vé' : 'Xác nhận đặt vé'} <ArrowRight size={16} /></button>
                </>}
              </form>
            )}
          </>
        )}
      </section>
    </div>
  )
}
