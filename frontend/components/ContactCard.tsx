import { Contact } from '../types/contact';

type Props = {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
};

export default function ContactCard({ contact, onEdit, onDelete }: Props) {
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-card">
      <div className="flex items-center justify-between gap-2">
        <div className="space-y-1">
          <p className="text-lg font-semibold text-text">{contact.name}</p>
          <p className="text-sm text-muted">{contact.company || 'Sin empresa'}</p>
        </div>
        <span className="rounded-pill border border-[rgba(74,222,128,0.3)] bg-[rgba(74,222,128,0.12)] px-3 py-1 text-xs font-semibold text-primary">
          ID {contact.id}
        </span>
      </div>
      <div className="grid gap-1 text-sm text-text">
        <p>
          <span className="text-muted">Email:</span> {contact.email}
        </p>
        <p>
          <span className="text-muted">Teléfono:</span> {contact.phone}
        </p>
      </div>
      <div className="flex justify-end gap-2">
        <button
          className="rounded-xl border border-border bg-panel px-3 py-2 text-sm font-semibold text-text transition hover:-translate-y-0.5"
          onClick={() => onEdit(contact)}
        >
          Editar
        </button>
        <button
          className="rounded-xl border border-[rgba(248,113,113,0.5)] bg-[rgba(248,113,113,0.12)] px-3 py-2 text-sm font-semibold text-[#fecdd3] transition hover:-translate-y-0.5"
          onClick={() => onDelete(contact)}
        >
          Eliminar
        </button>
      </div>
    </article>
  );
}
