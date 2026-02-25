'use client';

import { useState } from 'react';
import type { BlockForm } from '@/lib/cms/types';

export function FormBlock({ data }: { data: BlockForm }) {
  const tagline = data?.tagline;
  const headline = data?.headline ?? 'Send Us a Message';
  const form = data?.form;
  const fields = form?.fields ?? [
    { name: 'name', type: 'input', label: 'Name', required: true },
    { name: 'email', type: 'email', label: 'Email', required: true },
    { name: 'message', type: 'textarea', label: 'Message', required: true },
  ];
  const submitLabel = form?.submit_label ?? 'Send Message';
  const successMessage = form?.success_message ?? 'Thank you! Your message has been sent successfully.';

  const [values, setValues] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');
    try {
      // Kirim ke endpoint yang kamu set di Directus (webhook / form submission).
      // Contoh: POST ke Directus items atau third-party form service.
      const formBody = new URLSearchParams(values).toString();
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formBody,
      });
      if (response.ok) {
        setStatus('success');
        setValues({});
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-24 px-6 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          {tagline && (
            <p className="text-lg text-[#6F4E37] mb-2 font-medium">{tagline}</p>
          )}
          <h2 className="text-5xl font-bold text-[#3E2723] mb-4">{headline}</h2>
          <p className="text-xl text-[#5D4037]">We&apos;d love to hear from you</p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <form onSubmit={handleSubmit}>
              {fields.map((field) => {
                const name = field.name;
                const label = field.label ?? name;
                const required = field.required ?? false;
                const placeholder = field.placeholder ?? '';

                if (field.type === 'textarea') {
                  return (
                    <div key={name} className="mb-6">
                      <label htmlFor={name} className="block text-[#3E2723] font-semibold mb-2">
                        {label}
                        {required && ' *'}
                      </label>
                      <textarea
                        id={name}
                        name={name}
                        value={values[name] ?? ''}
                        onChange={handleChange}
                        required={required}
                        placeholder={placeholder}
                        rows={5}
                        className="w-full px-4 py-3 border border-[#E8E4DC] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6F4E37] text-[#3E2723] resize-none"
                      />
                    </div>
                  );
                }

                return (
                  <div key={name} className="mb-6">
                    <label htmlFor={name} className="block text-[#3E2723] font-semibold mb-2">
                      {label}
                      {required && ' *'}
                    </label>
                    <input
                      type={field.type === 'email' ? 'email' : 'text'}
                      id={name}
                      name={name}
                      value={values[name] ?? ''}
                      onChange={handleChange}
                      required={required}
                      placeholder={placeholder}
                      className="w-full px-4 py-3 border border-[#E8E4DC] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6F4E37] text-[#3E2723]"
                    />
                  </div>
                );
              })}

              {status === 'success' && (
                <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-xl">
                  {successMessage}
                </div>
              )}
              {status === 'error' && (
                <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-xl">
                  Something went wrong. Please try again.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#6F4E37] text-white font-semibold rounded-full hover:bg-[#5a3d2b] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : submitLabel}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
