import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const empty = { name: '', email: '', company: '', phone: '', status: 'Lead', notes: '' };
function validate(data) {
  const errors = {};
  if (data.name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'Enter a valid email address.';
  if (data.company.length > 100) errors.company = 'Keep company name under 100 characters.';
  if (data.phone.length > 30) errors.phone = 'Keep phone number under 30 characters.';
  if (data.notes.length > 1000) errors.notes = 'Keep notes under 1000 characters.';
  return errors;
}

export default function CustomerModal({ customer, onClose, onSave }) {
  const [form, setForm] = useState({ ...empty, ...customer }); const [errors, setErrors] = useState({}); const [notice, setNotice] = useState(''); const [busy, setBusy] = useState(false);
  useEffect(() => { const listener = (event) => { if (event.key === 'Escape') onClose(); }; window.addEventListener('keydown', listener); return () => window.removeEventListener('keydown', listener); }, [onClose]);
  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value });
  async function submit(event) { event.preventDefault(); const next = validate(form); setErrors(next); if (Object.keys(next).length) return; setBusy(true); setNotice(''); try { await onSave(form); } catch (error) { setNotice(error); } finally { setBusy(false); } }
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="customer-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-head"><div><span className="modal-kicker">YOUR CONTACTS</span><h2 id="modal-title">{customer ? 'Edit contact' : 'Add someone new'}<span className="green-period">.</span></h2><p>Good relationships start with the details.</p></div><button className="icon-button" onClick={onClose} aria-label="Close dialog"><X size={19} /></button></div>
    {notice && <div className="notice error-notice" role="alert">{notice}</div>}<form onSubmit={submit} className="customer-form" noValidate>
      <label className="field-wrap"><span className="field-label">Full name <b>*</b></span><input className="form-input" autoFocus value={form.name} onChange={set('name')} placeholder="e.g. Jordan Lee" />{errors.name && <span className="field-help error-text">{errors.name}</span>}</label>
      <label className="field-wrap"><span className="field-label">Email address <b>*</b></span><input className="form-input" type="email" value={form.email} onChange={set('email')} placeholder="jordan@company.com" />{errors.email && <span className="field-help error-text">{errors.email}</span>}</label>
      <div className="form-two-col"><label className="field-wrap"><span className="field-label">Company</span><input className="form-input" value={form.company} onChange={set('company')} placeholder="Company name" />{errors.company && <span className="field-help error-text">{errors.company}</span>}</label><label className="field-wrap"><span className="field-label">Phone</span><input className="form-input" type="tel" value={form.phone} onChange={set('phone')} placeholder="+1 (555) 000-0000" />{errors.phone && <span className="field-help error-text">{errors.phone}</span>}</label></div>
      <label className="field-wrap"><span className="field-label">Relationship</span><select className="form-input" value={form.status} onChange={set('status')}><option>Lead</option><option>Active</option><option>Inactive</option></select></label>
      <label className="field-wrap"><span className="field-label">A note to remember <span className="optional">OPTIONAL</span></span><textarea className="form-input notes-input" value={form.notes} onChange={set('notes')} placeholder="What would be helpful to remember next time?" rows={3} />{errors.notes && <span className="field-help error-text">{errors.notes}</span>}</label>
      <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button modal-submit" disabled={busy}>{busy ? 'Saving…' : customer ? 'Save changes' : 'Add contact'} <span>→</span></button></div>
    </form></section></div>;
}
