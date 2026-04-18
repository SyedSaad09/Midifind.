import { X, User, Phone, Calendar, FileText } from 'lucide-react';
import { useState } from 'react';
import { HospitalWithBeds } from '../lib/supabase';
import { saveBookingToGoogleSheets } from '../lib/googleSheets';

type BookingModalProps = {
  hospital: HospitalWithBeds | null;
  onClose: () => void;
};

export default function BookingModal({ hospital, onClose }: BookingModalProps) {
  const [formData, setFormData] = useState({
    patientName: '',
    age: '',
    phone: '',
    bedType: '',
    symptoms: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!hospital) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const bookingPayload = {
      patientName: formData.patientName,
      age: formData.age,
      phone: formData.phone,
      bedType: formData.bedType,
      symptoms: formData.symptoms,
      hospitalName: hospital.name,
      time: new Date().toISOString(),
    };

    const browserSheetsEnabled = !!import.meta.env.VITE_GOOGLE_SHEETS_ID && !!import.meta.env.VITE_GOOGLE_API_KEY;
    let persisted = false;

    try {
      if (browserSheetsEnabled) {
        persisted = await saveBookingToGoogleSheets(bookingPayload);
      }

      if (!persisted) {
        const response = await fetch('/api/bookings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(bookingPayload),
        });

        if (!response.ok) {
          throw new Error(`Booking endpoint returned ${response.status}`);
        }

        persisted = true;
      }

      // Send webhook notification in the background, but do not block booking persistence.
      const formBody = new URLSearchParams();
      formBody.append('Name', formData.patientName);
      formBody.append('Age', formData.age);
      formBody.append('phone', formData.phone);
      formBody.append('Bed type', formData.bedType);
      formBody.append('notes', formData.symptoms);
      formBody.append('hospitalName', hospital.name);
      formBody.append('time', bookingPayload.time);

      fetch('https://connect.pabbly.com/workflow/sendwebhookdata/IjU3NjcwNTZmMDYzMTA0M2M1MjZhNTUzNTUxMzIi_pc', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString(),
        mode: 'no-cors',
      }).catch((error) => {
        console.warn('Webhook payload failed, booking still persisted:', error);
      });
    } catch (error) {
      console.error('Booking submission error:', error);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => {
        onClose();
        setSubmitted(false);
        setFormData({ patientName: '', age: '', phone: '', bedType: '', symptoms: '' });
      }, 2000);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900/40 backdrop-blur-xl rounded-xl max-w-md w-full border border-slate-800/50 max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-6 border-b border-slate-800/50 flex items-center justify-between sticky top-0 bg-slate-900/80 backdrop-blur-md z-10 rounded-t-xl">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white">Book Bed</h2>
            <p className="text-sm text-slate-400 font-medium mt-1">{hospital.name}</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors bg-slate-800/50 hover:bg-slate-700 p-1.5 rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Booking Confirmed!</h3>
            <p className="text-slate-300 font-medium">The hospital will contact you shortly</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                <User className="w-4 h-4 inline mr-2" />
                Patient Name
              </label>
              <input
                type="text"
                required
                value={formData.patientName}
                onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                className="w-full bg-slate-900/60 backdrop-blur-sm border border-slate-700/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-colors"
                placeholder="Enter full name"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Age
                </label>
                <input
                  type="number"
                  required
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className="w-full bg-slate-900/60 backdrop-blur-sm border border-slate-700/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-colors"
                  placeholder="Age"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Phone
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-900/60 backdrop-blur-sm border border-slate-700/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-colors"
                  placeholder="Phone"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Bed Type Required
              </label>
              <select
                required
                value={formData.bedType}
                onChange={(e) => setFormData({ ...formData, bedType: e.target.value })}
                className="w-full bg-slate-900/60 backdrop-blur-sm border border-slate-700/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-colors"
              >
                <option value="">Select bed type</option>
                {hospital.bed_availability.map((bed) => (
                  <option key={bed.id} value={bed.bed_type}>
                    {bed.bed_type} ({bed.available_beds} available)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                <FileText className="w-4 h-4 inline mr-2" />
                Symptoms / Notes
              </label>
              <textarea
                value={formData.symptoms}
                onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                className="w-full bg-slate-900/60 backdrop-blur-sm border border-slate-700/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 resize-none transition-colors"
                rows={3}
                placeholder="Brief description of symptoms or requirements"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-slate-800/80 backdrop-blur-sm hover:bg-slate-700 text-slate-200 border border-slate-700/50 px-4 py-3 rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg font-medium transition-colors"
              >
                {isSubmitting ? 'Confirming...' : 'Confirm Booking'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
