import React, { useState } from 'react';
import { MessageSquarePlus, X, Check } from 'lucide-react';
import { ComplaintTicket } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';

interface NewComplaintModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddComplaint: (complaint: ComplaintTicket) => void;
}

export const NewComplaintModal: React.FC<NewComplaintModalProps> = ({
  isOpen,
  onClose,
  onAddComplaint,
}) => {
  const { t, tDistrict, tStatus } = useTranslation();
  const [district, setDistrict] = useState('Pune');
  const [complainant, setComplainant] = useState('Local Farmer Community');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('High');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    const newTicket: ComplaintTicket = {
      id: `CFT00${Math.floor(Math.random() * 900 + 100)}`,
      district,
      complainant,
      description,
      status: 'Open',
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      priority,
    };

    onAddComplaint(newTicket);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setDescription('');
      onClose();
    }, 900);
  };

  const districtList = [
    'Pune',
    'Jalgaon',
    'Nashik',
    'Solapur',
    'Chhatrapati Sambhajinagar',
    'Latur',
    'Kolhapur',
    'Ahmednagar',
    'Satara',
    'Nagpur',
    'Amravati',
    'Thane',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-xl border border-portal bg-portal-card p-6 shadow-2xl">
        <div className="flex items-start justify-between pb-3 border-b border-portal">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-status-critical/15 text-status-critical">
              <MessageSquarePlus className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-portal-text">{t.modals.complaintTitle}</h3>
              <p className="text-xs text-portal-secondary">{t.modals.complaintSubtitle}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-portal-secondary hover:text-portal-text cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>

        {isSuccess ? (
          <div className="py-6 text-center space-y-2">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-status-safe/20 text-status-safe">
              <Check className="h-6 w-6" />
            </div>
            <h4 className="text-sm font-bold text-portal-text">{t.modals.complaintSuccessTitle}</h4>
            <p className="text-xs text-portal-secondary">{t.modals.complaintSuccessDesc}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-4 text-xs">
            <div>
              <label className="block font-semibold text-portal-text mb-1">{t.modals.complaintDistrictLabel}</label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full rounded-md border border-portal-input bg-portal-input px-3 py-2 text-portal-text focus:outline-none focus:ring-1 focus:ring-portal-primary"
              >
                {districtList.map((d) => (
                  <option key={d} value={d}>
                    {tDistrict(d)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-portal-text mb-1">{t.modals.complaintComplainantLabel}</label>
              <input
                type="text"
                required
                value={complainant}
                onChange={(e) => setComplainant(e.target.value)}
                className="w-full rounded-md border border-portal-input bg-portal-input px-3 py-2 text-portal-text focus:outline-none focus:ring-1 focus:ring-portal-primary"
                placeholder={t.modals.complaintComplainantPlaceholder}
              />
            </div>

            <div>
              <label className="block font-semibold text-portal-text mb-1">{t.modals.complaintDescLabel}</label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t.modals.complaintDescPlaceholder}
                className="w-full rounded-md border border-portal-input bg-portal-input px-3 py-2 text-portal-text focus:outline-none focus:ring-1 focus:ring-portal-primary"
              />
            </div>

            <div>
              <label className="block font-semibold text-portal-text mb-1">{t.modals.complaintPriorityLabel}</label>
              <div className="flex gap-2">
                {(['Low', 'Medium', 'High'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`flex-1 rounded py-1.5 font-medium transition-all cursor-pointer ${
                      priority === p
                        ? p === 'High' ? 'bg-status-critical text-white' : p === 'Medium' ? 'bg-status-warning text-white' : 'bg-status-safe text-white'
                        : 'bg-portal-card-subtle text-portal-secondary hover:bg-portal-hover'
                    }`}
                  >
                    {tStatus(p)}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-portal">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md px-3 py-1.5 font-medium text-portal-secondary hover:bg-portal-hover cursor-pointer"
              >
                {t.common.cancel}
              </button>
              <button
                type="submit"
                className="rounded-md bg-portal-primary px-4 py-1.5 font-semibold text-white hover:opacity-95 shadow-xs cursor-pointer active:scale-95"
              >
                {t.modals.submitTicketBtn}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

