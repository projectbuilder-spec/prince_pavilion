import React, { useState } from 'react';
import {
  X,
  UtensilsCrossed,
  ShoppingBag,
  Smartphone,
  CreditCard,
  Banknote,
  CheckCircle2,
  MessageCircle,
  Lock,
  Loader2,
  QrCode,
  ExternalLink,
} from 'lucide-react';
import { useCafeStore } from '../store/useCafeStore';
import { Order, OrderMode, PaymentMethod } from '../types';
import { buildUpiIntentUrl, buildWhatsAppOrderUrl } from '../utils/whatsapp';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  qrTableNumber?: string;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, qrTableNumber }) => {
  const { cart, cartSubtotal, settings, placeOrder } = useCafeStore();

  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [orderMode, setOrderMode] = useState<OrderMode>('dine-in');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [tableNumber, setTableNumber] = useState(qrTableNumber || 'Table 1');
  const [guestCount, setGuestCount] = useState(2);
  const [pickupTime, setPickupTime] = useState('In 15 mins');
  const [notes, setNotes] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [cardLast4, setCardLast4] = useState('');
  const [processingPayment, setProcessingPayment] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const resetAndClose = () => {
    setStep('details');
    setCompletedOrder(null);
    setError('');
    onClose();
  };

  const handleContinueToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || customerPhone.replace(/\D/g, '').length < 10) {
      setError('Please enter your name and a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setStep('payment');
  };

  const handleConfirmOrder = () => {
    setError('');
    setProcessingPayment(true);

    setTimeout(() => {
      const paymentRef =
        paymentMethod === 'upi'
          ? `UPI-${Math.floor(100000000 + Math.random() * 900000000)}`
          : paymentMethod === 'card'
          ? `RZP-${Math.floor(100000000 + Math.random() * 900000000)}`
          : undefined;

      const created = placeOrder({
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        orderMode,
        tableNumber: orderMode === 'dine-in' ? tableNumber : undefined,
        guestCount: orderMode === 'dine-in' ? guestCount : undefined,
        pickupTime: orderMode === 'takeaway' ? pickupTime : undefined,
        notes: notes.trim() || undefined,
        items: cart.map((c) => ({
          id: c.item.id,
          name: c.item.name,
          price: c.item.price,
          quantity: c.quantity,
          isVeg: c.item.isVeg,
        })),
        subtotal: cartSubtotal,
        taxes: 0,
        total: cartSubtotal,
        paymentMethod,
        paymentStatus: paymentMethod === 'counter' ? 'pay-at-counter' : 'paid',
        paymentRef,
        whatsappSent: true,
      });

      setProcessingPayment(false);
      setCompletedOrder(created);
      setStep('success');
    }, 1100);
  };

  const upiLink = buildUpiIntentUrl(
    settings.upiId,
    settings.merchantName,
    cartSubtotal,
    completedOrder?.id
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl rounded-3xl bg-[#141210] border border-[#F5EFE6]/15 shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden my-8">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#F5EFE6]/10 flex items-center justify-between bg-[#181512]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#D9822B] font-semibold">
              Prince Pavilion Checkout
            </p>
            <h3 className="font-serif-display text-2xl font-semibold text-[#F5EFE6]">
              {step === 'details'
                ? 'Dine-In or Takeaway Details'
                : step === 'payment'
                ? 'Payment Gateway'
                : 'Order Confirmed!'}
            </h3>
          </div>
          <button
            onClick={resetAndClose}
            aria-label="Close Checkout"
            className="w-9 h-9 rounded-full bg-[#110F0D] border border-[#F5EFE6]/12 text-[#B6AA99] hover:text-[#F5EFE6] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* STEP 1: ORDER DETAILS (DINE-IN & TAKEAWAY ONLY) */}
        {step === 'details' && (
          <form onSubmit={handleContinueToPayment} className="p-6 space-y-5">
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setOrderMode('dine-in')}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  orderMode === 'dine-in'
                    ? 'bg-[#D9822B]/15 border-[#D9822B] text-[#F5EFE6]'
                    : 'bg-[#1A1714] border-[#F5EFE6]/10 text-[#B6AA99] hover:border-[#F5EFE6]/25'
                }`}
              >
                <UtensilsCrossed className="w-5 h-5 text-[#D9822B] mb-2" />
                <p className="font-semibold text-sm">Dine-In</p>
                <p className="text-[11px] opacity-75">Served fresh at your table</p>
              </button>

              <button
                type="button"
                onClick={() => setOrderMode('takeaway')}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  orderMode === 'takeaway'
                    ? 'bg-[#D9822B]/15 border-[#D9822B] text-[#F5EFE6]'
                    : 'bg-[#1A1714] border-[#F5EFE6]/10 text-[#B6AA99] hover:border-[#F5EFE6]/25'
                }`}
              >
                <ShoppingBag className="w-5 h-5 text-[#D9822B] mb-2" />
                <p className="font-semibold text-sm">Takeaway</p>
                <p className="text-[11px] opacity-75">Counter pickup opposite JNNCE</p>
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#B6AA99] mb-1.5">Your Name *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Aditya"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#1A1714] border border-[#F5EFE6]/12 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#D9822B]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#B6AA99] mb-1.5">WhatsApp / Mobile *</label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#1A1714] border border-[#F5EFE6]/12 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#D9822B]"
                />
              </div>
            </div>

            {orderMode === 'dine-in' ? (
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#B6AA99] mb-1.5">Select Table</label>
                  <select
                    value={qrTableNumber || tableNumber}
                    disabled={Boolean(qrTableNumber)}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1A1714] border border-[#F5EFE6]/12 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#D9822B]"
                  >
                    {Array.from({ length: settings.totalTables }, (_, i) => `Table ${i + 1}`).map(
                      (t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      )
                    )}
                    <option value="Games Lounge">Games Lounge (Carrom/Chess)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#B6AA99] mb-1.5">Guests</label>
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1A1714] border border-[#F5EFE6]/12 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#D9822B]"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-xs text-[#B6AA99] mb-1.5">Preferred Pickup Time</label>
                <div className="grid grid-cols-3 gap-2">
                  {['In 15 mins', 'In 30 mins', 'In 45 mins'].map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => setPickupTime(slot)}
                      className={`py-2.5 rounded-xl text-xs font-medium border cursor-pointer ${
                        pickupTime === slot
                          ? 'bg-[#D9822B]/20 border-[#D9822B] text-[#F5EFE6]'
                          : 'bg-[#1A1714] border-[#F5EFE6]/10 text-[#B6AA99]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs text-[#B6AA99] mb-1.5">
                Cooking Instructions (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Extra spicy chutney, less cheese..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#1A1714] border border-[#F5EFE6]/12 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#D9822B]"
              />
            </div>

            {error && <p className="text-xs text-rose-400">{error}</p>}

            <div className="pt-2 flex items-center justify-between border-t border-[#F5EFE6]/10">
              <div>
                <p className="text-xs text-[#B6AA99]">Total Amount</p>
                <p className="text-xl font-bold text-[#D4AF37]">₹{cartSubtotal}</p>
              </div>
              <button
                type="submit"
                className="px-7 py-3 rounded-full bg-gradient-to-r from-[#D9822B] to-[#C87D4B] text-[#0D0C0B] font-semibold text-sm cursor-pointer hover:brightness-110"
              >
                Continue to Payment
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: PAYMENT GATEWAY (UPI / CARD / PAY AT COUNTER) */}
        {step === 'payment' && (
          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-[#1A1714] border border-[#F5EFE6]/10">
              <div>
                <p className="text-xs text-[#B6AA99]">
                  {orderMode === 'dine-in'
                    ? `Dine-In · ${tableNumber}`
                    : `Takeaway · ${pickupTime}`}
                </p>
                <p className="text-sm font-medium text-[#F5EFE6]">{customerName}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#B6AA99]">Payable</p>
                <p className="text-xl font-bold text-[#D4AF37]">₹{cartSubtotal}</p>
              </div>
            </div>

            {/* Gateway Methods */}
            <div className="space-y-2.5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#B6AA99] font-semibold">
                Select Payment Method
              </p>

              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`w-full p-4 rounded-2xl border flex items-center gap-4 text-left transition-all cursor-pointer ${
                  paymentMethod === 'upi'
                    ? 'bg-[#D9822B]/15 border-[#D9822B]'
                    : 'bg-[#1A1714] border-[#F5EFE6]/10 hover:border-[#F5EFE6]/25'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#D9822B]/20 text-[#D9822B] flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#F5EFE6]">
                    UPI Instant Pay (GPay / PhonePe / Paytm)
                  </p>
                  <p className="text-xs text-[#B6AA99]">Zero convenience fee · UPI ID: {settings.upiId}</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`w-full p-4 rounded-2xl border flex items-center gap-4 text-left transition-all cursor-pointer ${
                  paymentMethod === 'card'
                    ? 'bg-[#D9822B]/15 border-[#D9822B]'
                    : 'bg-[#1A1714] border-[#F5EFE6]/10 hover:border-[#F5EFE6]/25'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#D9822B]/20 text-[#D9822B] flex items-center justify-center">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#F5EFE6]">
                    Credit / Debit Card (Razorpay Gateway)
                  </p>
                  <p className="text-xs text-[#B6AA99]">Visa, Mastercard, RuPay · 256-bit encrypted</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('counter')}
                className={`w-full p-4 rounded-2xl border flex items-center gap-4 text-left transition-all cursor-pointer ${
                  paymentMethod === 'counter'
                    ? 'bg-[#D9822B]/15 border-[#D9822B]'
                    : 'bg-[#1A1714] border-[#F5EFE6]/10 hover:border-[#F5EFE6]/25'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#D9822B]/20 text-[#D9822B] flex items-center justify-center">
                  <Banknote className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#F5EFE6]">
                    Pay at Cafe Counter (Cash / QR)
                  </p>
                  <p className="text-xs text-[#B6AA99]">Pay when your order arrives or at pickup</p>
                </div>
              </button>
            </div>

            {/* UPI Details Panel */}
            {paymentMethod === 'upi' && (
              <div className="p-4 rounded-2xl bg-[#110F0D] border border-[#D9822B]/30 flex flex-col sm:flex-row items-center gap-4">
                <div className="w-20 h-20 rounded-xl bg-white p-2 flex items-center justify-center shrink-0">
                  <QrCode className="w-14 h-14 text-[#0D0C0B]" />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <p className="text-xs font-semibold text-[#F5EFE6]">
                    Pay ₹{cartSubtotal} to {settings.upiId}
                  </p>
                  <p className="text-[11px] text-[#B6AA99] mt-1">
                    Tap below to launch your UPI app directly, or click Complete Payment to verify.
                  </p>
                  <a
                    href={upiLink}
                    className="inline-flex items-center gap-1.5 text-xs text-[#D9822B] font-semibold mt-2 hover:underline"
                  >
                    Open UPI App
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )}

            {/* Card Details Panel */}
            {paymentMethod === 'card' && (
              <div className="p-4 rounded-2xl bg-[#110F0D] border border-[#F5EFE6]/12 space-y-3">
                <div className="flex items-center justify-between text-[11px] text-[#B6AA99]">
                  <span className="flex items-center gap-1">
                    <Lock className="w-3 h-3 text-emerald-400" />
                    Gateway Key: {settings.razorpayKeyId}
                  </span>
                  <span>Razorpay Secured</span>
                </div>
                <input
                  type="text"
                  maxLength={19}
                  value={cardLast4}
                  onChange={(e) => setCardLast4(e.target.value)}
                  placeholder="Card Number (Demo: 4242 4242 4242 4242)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A1714] border border-[#F5EFE6]/12 text-xs text-[#F5EFE6]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="MM / YY"
                    className="px-3.5 py-2.5 rounded-xl bg-[#1A1714] border border-[#F5EFE6]/12 text-xs text-[#F5EFE6]"
                  />
                  <input
                    type="password"
                    placeholder="CVV"
                    maxLength={4}
                    className="px-3.5 py-2.5 rounded-xl bg-[#1A1714] border border-[#F5EFE6]/12 text-xs text-[#F5EFE6]"
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep('details')}
                className="px-5 py-3 rounded-full bg-[#1A1714] border border-[#F5EFE6]/15 text-xs font-medium text-[#EAE0D5] cursor-pointer"
              >
                Back
              </button>

              <button
                type="button"
                disabled={processingPayment}
                onClick={handleConfirmOrder}
                className="flex-1 py-3.5 rounded-full bg-gradient-to-r from-[#D9822B] to-[#C87D4B] text-[#0D0C0B] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {processingPayment ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing...
                  </>
                ) : paymentMethod === 'counter' ? (
                  `Place Order · ₹${cartSubtotal}`
                ) : (
                  `Pay ₹${cartSubtotal} & Place Order`
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: SUCCESS & WHATSAPP DISPATCH */}
        {step === 'success' && completedOrder && (
          <div className="p-6 sm:p-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#D9822B] font-semibold">
                Order {completedOrder.id}
              </span>
              <h4 className="font-serif-display text-3xl text-[#F5EFE6] mt-1">
                Sent to Kitchen!
              </h4>
              <p className="text-sm text-[#B6AA99] mt-2">
                {completedOrder.orderMode === 'dine-in'
                  ? `We’re preparing your order for ${completedOrder.tableNumber}.`
                  : `Your takeaway will be ready at the counter (${completedOrder.pickupTime}).`}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#1A1714] border border-[#F5EFE6]/10 text-left text-xs space-y-2">
              <div className="flex justify-between text-[#B6AA99]">
                <span>Payment Status</span>
                <span className="text-[#F5EFE6] font-semibold uppercase">
                  {completedOrder.paymentStatus === 'paid'
                    ? `Paid (${completedOrder.paymentRef})`
                    : 'Pay at Counter'}
                </span>
              </div>
              <div className="flex justify-between text-[#B6AA99]">
                <span>Total Amount</span>
                <span className="text-[#D4AF37] font-bold">₹{completedOrder.total}</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={buildWhatsAppOrderUrl(settings.whatsappNumber, completedOrder)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-[#25D366] text-[#0A1F12] font-bold text-sm flex items-center justify-center gap-2 hover:brightness-105 transition-all shadow-[0_8px_24px_rgba(37,211,102,0.3)]"
              >
                <MessageCircle className="w-4 h-4" />
                Send Order Receipt on WhatsApp
              </a>

              <button
                onClick={resetAndClose}
                className="w-full py-3 rounded-full bg-[#1A1714] border border-[#F5EFE6]/15 text-xs font-medium text-[#EAE0D5] cursor-pointer"
              >
                Back to Menu
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
