'use client';

import { useEffect, useMemo, useState } from 'react';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';
import ContactCard from '../components/ContactCard';
import ContactForm from '../components/ContactForm';
import Modal from '../components/Modal';
import { createContact, deleteContact, fetchContacts, updateContact } from '../lib/api';
import { Contact, ContactPayload } from '../types/contact';

export default function HomePage() {
  const PAGE_SIZE = 12;
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<Contact | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);

  const toast = useMemo(
    () =>
      Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 2400,
        timerProgressBar: true,
        background: '#0b1221',
        color: '#e2e8f0',
        customClass: {
          popup: 'rounded-xl shadow-lg border border-[rgba(148,163,184,0.3)]',
        },
      }),
    []
  );

  const modalStyle = useMemo(
    () => ({
      background: '#0b1221',
      color: '#e2e8f0',
      confirmButtonColor: '#f87171',
      cancelButtonColor: '#1f2937',
      customClass: {
        popup: 'rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.35)] border border-[rgba(148,163,184,0.2)]',
      },
    }),
    []
  );

  useEffect(() => {
    loadContacts({ page: 1 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadContacts({ term, page: nextPage }: { term?: string; page?: number } = {}) {
    try {
      setLoading(true);
      const termToUse = term ?? search;
      const pageToUse = nextPage ?? page;

      const result = await fetchContacts({ search: termToUse || undefined, page: pageToUse, pageSize: PAGE_SIZE });

      setContacts(result.data);
      setTotal(result.total);
      setPage(result.page);
      setPageCount(result.pageCount || 1);
    } catch (error) {
      console.error(error);
      notifyError('No se pudieron cargar los contactos');
    } finally {
      setLoading(false);
    }
  }

  function notifySuccess(message: string) {
    toast.fire({ icon: 'success', title: message, iconColor: '#22c55e' });
  }

  function notifyError(message: string) {
    toast.fire({ icon: 'error', title: message, iconColor: '#f87171' });
  }

  function handleCreateClick() {
    setSelected(null);
    setModalOpen(true);
  }

  function handleEdit(contact: Contact) {
    setSelected(contact);
    setModalOpen(true);
  }

  async function handleDelete(contact: Contact) {
    const result = await Swal.fire({
      title: 'Eliminar contacto',
      text: `¿Eliminar a ${contact.name}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Eliminar',
      cancelButtonText: 'Cancelar',
      ...modalStyle,
    });
    if (!result.isConfirmed) return;
    try {
      await deleteContact(contact.id);
      notifySuccess('Contacto eliminado');
      await loadContacts({ term: search, page });
    } catch (error) {
      console.error(error);
      notifyError('No se pudo eliminar el contacto');
    }
  }

  async function handleSubmit(payload: ContactPayload) {
    try {
      setSubmitting(true);
      if (selected) {
        await updateContact(selected.id, payload);
        notifySuccess('Contacto actualizado');
      } else {
        await createContact(payload);
        notifySuccess('Contacto creado');
      }
      setModalOpen(false);
      setSelected(null);
      await loadContacts({ term: search, page });
    } catch (error: unknown) {
      console.error(error);
      const message = error instanceof Error ? error.message : 'Ocurrió un error';
      notifyError(message);
    } finally {
      setSubmitting(false);
    }
  }

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(1);
    loadContacts({ term: search, page: 1 });
  }

  function handlePageChange(nextPage: number) {
    if (nextPage < 1 || nextPage > pageCount || loading) return;
    loadContacts({ term: search, page: nextPage });
  }

  const start = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const end = total === 0 ? 0 : Math.min(page * PAGE_SIZE, total);

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-12">
      <header className="mb-8 flex flex-col items-start justify-between gap-4 md:mb-10 md:flex-row md:items-center md:gap-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Directorio de Contactos</p>
          <h1 className="text-3xl font-bold text-text md:text-4xl">Gestiona tu agenda en minutos</h1>
          <p
            className="max-w-2xl text-base font-semibold md:text-lg"
            style={{ color: '#ffffff' }}
          >
            Lista, busca, crea, edita y elimina contactos sin salir de esta vista.
          </p>
        </div>
        <button
          className="inline-flex items-center gap-2 rounded-xl border border-[rgba(34,197,94,0.35)] bg-gradient-to-r from-primary to-primaryStrong px-4 py-3 text-sm font-semibold text-[#0b1120] shadow-[0_10px_30px_rgba(34,197,94,0.2)] transition hover:-translate-y-0.5"
          onClick={handleCreateClick}
        >
          + Nuevo contacto
        </button>
      </header>

      <section className="mb-6 flex flex-col items-start gap-3 md:mb-8 md:flex-row md:items-center md:gap-4">
        <form className="flex w-full gap-3 md:flex-1" onSubmit={handleSearch}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre, email o empresa"
            className="w-full rounded-xl border border-border bg-panel px-4 py-3 text-text placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
          />
          <button
            type="submit"
            className="rounded-xl border border-border bg-panel px-4 py-3 text-sm font-semibold text-text transition hover:-translate-y-0.5"
          >
            Buscar
          </button>
        </form>
        <span className="text-sm text-muted">
          {total === 0 ? 'Sin resultados' : `Mostrando ${start}-${end} de ${total}`}
        </span>
      </section>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 animate-pulse">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 shrink-0 rounded-full bg-white/10" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 rounded bg-white/10" />
                  <div className="h-3 w-1/2 rounded bg-white/10" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-3 w-full rounded bg-white/10" />
                <div className="h-3 w-3/4 rounded bg-white/10" />
              </div>
              <div className="flex items-center justify-between border-t border-border pt-2">
                <div className="h-5 w-12 rounded-full bg-white/10" />
                <div className="flex gap-1.5">
                  <div className="h-6 w-16 rounded-lg bg-white/10" />
                  <div className="h-6 w-20 rounded-lg bg-white/10" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : contacts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-white/5 px-6 py-10 text-center text-muted">
          No hay contactos aún. Crea el primero.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {contacts.map((contact) => (
            <ContactCard key={contact.id} contact={contact} onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {total > 0 && (
        <div className="mt-8 flex flex-col items-center justify-between gap-3 rounded-xl border border-border bg-panel px-4 py-3 text-sm text-text md:flex-row">
          <span className="text-muted">
            Mostrando {start}-{end} de {total}
          </span>
          <div className="flex items-center gap-2">
            <button
              className="rounded-lg border border-border bg-card px-3 py-2 font-semibold text-text transition hover:-translate-y-0.5 disabled:opacity-50"
              onClick={() => handlePageChange(page - 1)}
              disabled={page <= 1 || loading}
            >
              Anterior
            </button>
            <span className="px-2 text-muted">
              Página {page} de {Math.max(pageCount, 1)}
            </span>
            <button
              className="rounded-lg border border-border bg-card px-3 py-2 font-semibold text-text transition hover:-translate-y-0.5 disabled:opacity-50"
              onClick={() => handlePageChange(page + 1)}
              disabled={page >= pageCount || total === 0 || loading}
            >
              Siguiente
            </button>
          </div>
        </div>
      )}

      {modalOpen && (
        <Modal title={selected ? 'Editar contacto' : 'Nuevo contacto'} onClose={() => setModalOpen(false)}>
          <ContactForm
            initial={selected || undefined}
            onSubmit={handleSubmit}
            onCancel={() => setModalOpen(false)}
            submitting={submitting}
          />
        </Modal>
      )}
    </main>
  );
}
