import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function OtpModal({ phone, onClose, onVerified }) {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [error, setError] = useState('');
  const inputRefs = useRef([]);

  // Countdown timer for Resend OTP
  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // Auto-focus first box when modal opens
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const updated = [...otp];
    updated[index] = digit;
    setOtp(updated);
    if (error) setError('');

    // Move focus to next box
    if (digit && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const entered = otp.join('');
    if (entered.length < 4) {
      setError('Please enter all 4 digits.');
      return;
    }
    if (entered !== '1234') {
      setError('Invalid OTP. Use 1234 for demo.');
      return;
    }
    onVerified();
  };

  const handleResend = () => {
    setOtp(['', '', '', '']);
    setError('');
    setTimer(30);
    inputRefs.current[0]?.focus();
  };

  const formattedTime = `00:${String(timer).padStart(2, '0')}`;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
      <div className="w-full max-w-[430px] bg-white rounded-t-3xl sm:rounded-2xl p-6 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Enter OTP</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-gray-600 mb-6">
          We&apos;ve sent a 4-digit OTP to{' '}
          <span className="font-semibold text-gray-900">+91 {phone}</span>
          <button
            type="button"
            onClick={onClose}
            className="ml-2 text-blue-700 font-semibold hover:underline cursor-pointer"
          >
            Edit
          </button>
        </p>

        {/* OTP Boxes */}
        <form onSubmit={handleVerify} className="space-y-5">
          <div className="flex justify-center gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="tel"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-14 h-14 text-center text-2xl font-bold border-2 border-gray-200 focus:border-blue-600 rounded-xl outline-none transition-colors"
              />
            ))}
          </div>

          {error && (
            <p className="text-center text-xs text-red-600 font-medium">{error}</p>
          )}

          {/* Resend Timer */}
          <div className="text-center text-sm text-gray-500">
            {timer > 0 ? (
              <span>Resend OTP in <span className="font-semibold text-gray-800">{formattedTime}</span></span>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                className="text-blue-700 font-semibold hover:underline cursor-pointer"
              >
                Resend OTP
              </button>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-blue-700 hover:bg-blue-800 active:scale-[0.99] text-white font-semibold rounded-xl shadow-md transition-all cursor-pointer"
          >
            Verify OTP
          </button>
          <p className="text-center text-[11px] text-gray-400">Demo OTP: 1234</p>
        </form>
      </div>
    </div>
  );
}