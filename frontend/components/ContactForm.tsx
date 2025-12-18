import { useEffect, useState } from 'react';
import { Contact, ContactPayload } from '../types/contact';

type Props = {
  initial?: Contact;
  onSubmit: (payload: ContactPayload) => void;
  onCancel: () => void;
  submitting?: boolean;
};

export default function ContactForm({ initial, onSubmit, onCancel, submitting }: Props) {
  const [form, setForm] = useState<ContactPayload>({
    name: '',
    email: '',
    phone: '',
    company: '',
  });

  useEffect(() => {
    if (initial) {
      setForm({
        name: initial.name,
        email: initial.email,
        phone: initial.phone,
        company: initial.company || '',
      });
    }
  }, [initial]);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit({ ...form, company: form.company || undefined });
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-muted">
          <span>Nombre</span>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Jane Doe"
            required
            className="w-full rounded-xl border border-border bg-panel px-4 py-3 text-text placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-muted">
          <span>Email</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="jane@company.com"
            required
            className="w-full rounded-xl border border-border bg-panel px-4 py-3 text-text placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-muted">
          <span>Teléfono</span>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+34 600 000 000"
            required
            className="w-full rounded-xl border border-border bg-panel px-4 py-3 text-text placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-muted">
          <span>Empresa (opcional)</span>
          <input
            name="company"
            value={form.company || ''}
            onChange={handleChange}
            placeholder="Acme Inc."
            className="w-full rounded-xl border border-border bg-panel px-4 py-3 text-text placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
          />
        </label>
      </div>
      <div className="flex justify-end gap-3">
        <button
          type="button"
          className="rounded-xl border border-border bg-panel px-4 py-3 text-sm font-semibold text-text transition hover:-translate-y-0.5 disabled:opacity-70"
          onClick={onCancel}
          disabled={submitting}
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="rounded-xl border border-[rgba(34,197,94,0.35)] bg-gradient-to-r from-primary to-primaryStrong px-4 py-3 text-sm font-semibold text-[#0b1120] shadow-[0_10px_30px_rgba(34,197,94,0.2)] transition hover:-translate-y-0.5 disabled:opacity-70"
          disabled={submitting}
        >
          {submitting ? 'Guardando...' : initial ? 'Actualizar' : 'Crear'}
        </button>
      </div>
    </form>
  );
}
