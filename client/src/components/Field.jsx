import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function Field({ label, icon: Icon, error, type = 'text', hint, ...props }) {
  const [show, setShow] = useState(false);
  const password = type === 'password';
  return <label className={`field-wrap ${error ? 'field-error' : ''}`}>
    <span className="field-label">{label}</span>
    <span className="input-shell">{Icon && <Icon size={16} className="input-icon" />}<input type={password && show ? 'text' : type} {...props} />{password && <button type="button" className="password-toggle" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={17} /> : <Eye size={17} />}</button>}</span>
    {error ? <span className="field-help error-text">{error}</span> : hint ? <span className="field-help">{hint}</span> : null}
  </label>;
}
