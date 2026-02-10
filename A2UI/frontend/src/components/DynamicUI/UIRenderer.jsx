import { useState, useEffect } from 'react';
import FormField from './FormField';
import ConfirmationScreen from './ConfirmationScreen';

export default function UIRenderer({ uiSchema, onSubmit, confirmation, onNewBooking }) {
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize form with default values from schema
  useEffect(() => {
    if (uiSchema?.fields) {
      const defaults = {};
      uiSchema.fields.forEach((field) => {
        if (field.default !== undefined) {
          defaults[field.id] = field.default;
        }
      });
      setFormData(defaults);
    }
  }, [uiSchema]);

  // Show confirmation screen if we have a confirmation
  if (confirmation) {
    return <ConfirmationScreen confirmation={confirmation} onNewBooking={onNewBooking} />;
  }

  // If no UI schema, show placeholder
  if (!uiSchema) {
    return (
      <div className="flex items-center justify-center h-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="text-center p-8 max-w-md">
          <div className="mb-6">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-500/15 to-purple-600/15 border border-white/10 rounded-2xl flex items-center justify-center">
              <span className="text-5xl">🎨</span>
            </div>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">A2UI Dynamic Forms</h3>
          <p className="text-sm text-slate-400 mb-6">
            When you request a booking, the AI agent will generate a JSON schema that renders as a dynamic form here.
          </p>
          <div className="bg-white/5 rounded-xl p-5 border border-white/10">
            <p className="text-xs text-slate-500 mb-3 font-medium uppercase tracking-wider">How it works</p>
            <div className="space-y-2.5 text-sm text-left">
              <div className="flex items-center gap-3 text-slate-300">
                <span className="w-6 h-6 rounded-md bg-blue-500/20 flex items-center justify-center text-xs font-bold text-blue-400">1</span>
                <span>You describe what to book</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <span className="w-6 h-6 rounded-md bg-purple-500/20 flex items-center justify-center text-xs font-bold text-purple-400">2</span>
                <span>AI generates a JSON schema</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <span className="w-6 h-6 rounded-md bg-emerald-500/20 flex items-center justify-center text-xs font-bold text-emerald-400">3</span>
                <span>Form renders dynamically here</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleFieldChange = (fieldId, value) => {
    setFormData((prev) => ({
      ...prev,
      [fieldId]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmit(uiSchema.bookingType, formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="h-full overflow-y-auto bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-5 shadow-xl shadow-blue-900/30">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl shadow-inner">
            {uiSchema.icon || '📋'}
          </div>
          <div>
            <h2 className="text-lg font-bold">{uiSchema.title}</h2>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="px-2.5 py-0.5 bg-white/20 rounded-md text-xs font-medium">{uiSchema.bookingType}</span>
              <span className="text-xs text-blue-200">{uiSchema.fields?.length || 0} fields</span>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-6">
        <div className="space-y-1">
          {uiSchema.fields?.map((field) => (
            <FormField
              key={field.id}
              field={field}
              value={formData[field.id]}
              onChange={handleFieldChange}
            />
          ))}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-6 py-3.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 disabled:from-slate-700 disabled:to-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Processing...
            </>
          ) : (
            <>
              <span>{uiSchema.icon || '✓'}</span>
              {uiSchema.submitLabel || 'Submit'}
            </>
          )}
        </button>

        {/* A2UI Badge */}
        <div className="mt-6 text-center">
          <span className="inline-flex items-center gap-2 text-xs text-slate-500 bg-white/5 border border-white/10 px-3 py-2 rounded-full">
            <span className="text-base">⚡</span>
            Powered by A2UI Protocol
          </span>
        </div>
      </form>
    </div>
  );
}
