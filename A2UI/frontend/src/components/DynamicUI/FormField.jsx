export default function FormField({ field, value, onChange }) {
  const { id, type, label, placeholder, required, options, min, max } = field;

  const baseInputClass = "w-full px-4 py-3 bg-white/10 border border-white/15 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 text-sm transition-all duration-200";

  const renderInput = () => {
    switch (type) {
      case 'text':
        return (
          <input
            type="text"
            id={id}
            value={value || ''}
            onChange={(e) => onChange(id, e.target.value)}
            placeholder={placeholder}
            required={required}
            className={baseInputClass}
          />
        );

      case 'email':
        return (
          <input
            type="email"
            id={id}
            value={value || ''}
            onChange={(e) => onChange(id, e.target.value)}
            placeholder={placeholder || 'email@example.com'}
            required={required}
            className={baseInputClass}
          />
        );

      case 'phone':
        return (
          <input
            type="tel"
            id={id}
            value={value || ''}
            onChange={(e) => onChange(id, e.target.value)}
            placeholder={placeholder || '+91 9876543210'}
            required={required}
            className={baseInputClass}
          />
        );

      case 'date':
        return (
          <input
            type="date"
            id={id}
            value={value || ''}
            onChange={(e) => onChange(id, e.target.value)}
            required={required}
            className={baseInputClass + " [color-scheme:dark]"}
          />
        );

      case 'time':
        return (
          <input
            type="time"
            id={id}
            value={value || ''}
            onChange={(e) => onChange(id, e.target.value)}
            required={required}
            className={baseInputClass + " [color-scheme:dark]"}
          />
        );

      case 'datetime':
        return (
          <input
            type="datetime-local"
            id={id}
            value={value || ''}
            onChange={(e) => onChange(id, e.target.value)}
            required={required}
            className={baseInputClass + " [color-scheme:dark]"}
          />
        );

      case 'number':
        return (
          <input
            type="number"
            id={id}
            value={value || ''}
            onChange={(e) => onChange(id, e.target.value)}
            min={min}
            max={max}
            required={required}
            className={baseInputClass}
          />
        );

      case 'textarea':
        return (
          <textarea
            id={id}
            value={value || ''}
            onChange={(e) => onChange(id, e.target.value)}
            placeholder={placeholder}
            required={required}
            rows={3}
            className={baseInputClass + " resize-none"}
          />
        );

      case 'select':
        return (
          <select
            id={id}
            value={value || ''}
            onChange={(e) => onChange(id, e.target.value)}
            required={required}
            className={baseInputClass}
          >
            <option value="" className="bg-slate-900 text-slate-400">Select {label}</option>
            {options?.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-slate-900 text-white">
                {opt.label}
              </option>
            ))}
          </select>
        );

      default:
        return (
          <input
            type="text"
            id={id}
            value={value || ''}
            onChange={(e) => onChange(id, e.target.value)}
            placeholder={placeholder}
            required={required}
            className={baseInputClass}
          />
        );
    }
  };

  // Get icon for field type
  const getFieldIcon = () => {
    const icons = {
      text: '📝',
      email: '📧',
      phone: '📱',
      date: '📅',
      time: '🕐',
      datetime: '📆',
      number: '🔢',
      textarea: '📄',
      select: '📋'
    };
    return icons[type] || '📝';
  };

  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
        <span className="text-base">{getFieldIcon()}</span>
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {renderInput()}
    </div>
  );
}
