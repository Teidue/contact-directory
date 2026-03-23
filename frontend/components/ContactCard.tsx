import { Mail, Phone, Building2, Pencil, Trash2 } from 'lucide-react';
import { Contact } from '../types/contact';

type Props = {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
};

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

// Stable color from name so initials color is always the same for the same contact
const AVATAR_COLORS = [
  ['#4ade80', '#166534'],
  ['#38bdf8', '#0c4a6e'],
  ['#a78bfa', '#4c1d95'],
  ['#fb923c', '#7c2d12'],
  ['#f472b6', '#831843'],
  ['#34d399', '#064e3b'],
];

function avatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) & 0xffff;
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

export default function ContactCard({ contact, onEdit, onDelete }: Props) {
  const initials = getInitials(contact.name);
  const [fg, bg] = avatarColor(contact.name);

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition hover:-translate-y-0.5 hover:border-[rgba(74,222,128,0.3)]">
      {/* Avatar + name row */}
      <div className="flex items-center gap-3">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold"
          style={{ background: `${bg}33`, color: fg, border: `1.5px solid ${fg}55` }}
        >
          {initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-base font-semibold text-text">{contact.name}</p>
          {contact.company && (
            <p className="flex items-center gap-1 truncate text-xs text-muted">
              <Building2 className="h-3 w-3 shrink-0" />
              {contact.company}
            </p>
          )}
        </div>
      </div>

      {/* Contact details */}
      <div className="grid gap-1.5 text-sm">
        <p className="flex items-center gap-2 text-text/80">
          <Mail className="h-3.5 w-3.5 shrink-0 text-muted" />
          <span className="truncate">{contact.email}</span>
        </p>
        <p className="flex items-center gap-2 text-text/80">
          <Phone className="h-3.5 w-3.5 shrink-0 text-muted" />
          <span>{contact.phone}</span>
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between gap-2 pt-1 border-t border-border">
        <span className="rounded-full border border-[rgba(74,222,128,0.25)] bg-[rgba(74,222,128,0.08)] px-2.5 py-0.5 text-xs font-medium text-primary">
          ID {contact.id}
        </span>
        <div className="flex gap-1.5">
          <button
            title="Editar"
            className="flex items-center gap-1.5 rounded-lg border border-border bg-panel px-3 py-1.5 text-xs font-semibold text-text transition hover:-translate-y-0.5 hover:border-sky-500/50 hover:text-sky-400"
            onClick={() => onEdit(contact)}
          >
            <Pencil className="h-3 w-3" /> Editar
          </button>
          <button
            title="Eliminar"
            className="flex items-center gap-1.5 rounded-lg border border-[rgba(248,113,113,0.35)] bg-[rgba(248,113,113,0.08)] px-3 py-1.5 text-xs font-semibold text-[#fca5a5] transition hover:-translate-y-0.5 hover:border-[rgba(248,113,113,0.7)]"
            onClick={() => onDelete(contact)}
          >
            <Trash2 className="h-3 w-3" /> Eliminar
          </button>
        </div>
      </div>
    </article>
  );
}
