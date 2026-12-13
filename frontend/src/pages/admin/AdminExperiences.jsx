import { useState } from 'react';
import { useAdminResource } from '../../hooks/useAdminResource';
import { formatDateRange } from '../../utils/format';
import { Checkbox, EmptyState, Loading, PageHeader, PrimaryButton, SecondaryButton, TextArea, TextInput } from '../../components/admin/fields';

const EMPTY = { id: '', company: '', role: '', location: '', description: '', startDate: '', endDate: '', current: false };
const toInputDate = (d) => (d ? String(d).split('T')[0] : '');

const AdminExperiences = () => {
  const { items, loading, saving, fieldErrors, setFieldErrors, save, remove } = useAdminResource('/experiences', 'Experience');
  const [form, setForm] = useState(null);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const close = () => {
    setForm(null);
    setFieldErrors({});
  };

  const edit = (exp) =>
    setForm({
      ...EMPTY,
      ...exp,
      id: exp._id,
      location: exp.location || '',
      description: exp.description || '',
      startDate: toInputDate(exp.startDate),
      endDate: toInputDate(exp.endDate),
    });

  const submit = async (e) => {
    e.preventDefault();
    const payload = {
      company: form.company,
      role: form.role,
      location: form.location,
      description: form.description,
      startDate: form.startDate,
      current: form.current,
      endDate: form.current ? '' : form.endDate,
    };
    if (await save(form.id, payload)) close();
  };

  if (loading) return <Loading />;

  return (
    <div className="font-mono text-black">
      <PageHeader title="Experience" subtitle="Current roles first, then newest" accent="#000" action={!form && <PrimaryButton onClick={() => setForm(EMPTY)}>+ Add Experience</PrimaryButton>} />

      {form ? (
        <div className="bg-white border-4 border-black p-6 sm:p-10 mb-8 shadow-[8px_8px_0px_0px_#00ff00]">
          <h2 className="text-3xl font-black uppercase mb-8 border-b-4 border-black pb-4">{form.id ? 'Edit Experience' : 'Add New Experience'}</h2>
          <form onSubmit={submit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <TextInput label="Company" value={form.company} onChange={set('company')} required error={fieldErrors.company} />
              <TextInput label="Role" value={form.role} onChange={set('role')} required error={fieldErrors.role} />
              <TextInput label="Location" value={form.location} onChange={set('location')} hint="Optional, e.g. Remote" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TextInput label="Start Date" type="date" value={form.startDate} onChange={set('startDate')} required error={fieldErrors.startDate} />
              <TextInput label="End Date" type="date" value={form.endDate} onChange={set('endDate')} disabled={form.current} required={!form.current} min={form.startDate} />
            </div>
            <Checkbox label="I currently work here" checked={form.current} onChange={set('current')} />
            <TextArea label="Description" value={form.description} onChange={set('description')} hint="What you did and achieved" />
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t-4 border-black">
              <PrimaryButton type="submit" disabled={saving} className="flex-1">{saving ? 'Saving…' : 'Save'}</PrimaryButton>
              <SecondaryButton onClick={close}>Cancel</SecondaryButton>
            </div>
          </form>
        </div>
      ) : items.length === 0 ? (
        <EmptyState>No experience yet. Add jobs, internships or freelance work.</EmptyState>
      ) : (
        <div className="space-y-6">
          {items.map((exp) => (
            <div key={exp._id} className="bg-white border-4 border-black p-6 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#000000] transition-all flex flex-col md:flex-row gap-6 items-start">
              <div className="w-full md:w-1/4 shrink-0 bg-black text-white p-4">
                <h3 className="font-black uppercase text-xl text-[#00ff00] break-words">{exp.company}</h3>
                <p className="font-bold text-sm">{formatDateRange(exp, { upper: true, present: 'NOW' })}</p>
                {exp.location && <p className="text-xs font-bold opacity-70 mt-1">{exp.location}</p>}
              </div>
              <div className="flex-1">
                <h4 className="text-2xl font-black uppercase mb-2">{exp.role}</h4>
                <p className="font-medium text-gray-700 whitespace-pre-line">{exp.description}</p>
              </div>
              <div className="flex md:flex-col gap-3 w-full md:w-auto shrink-0">
                <button onClick={() => edit(exp)} className="flex-1 border-4 border-black bg-[#e5e5e5] px-4 py-2 font-black uppercase hover:bg-[#ff00ff] hover:text-white">Edit</button>
                <button onClick={() => remove(exp._id)} className="flex-1 border-4 border-black bg-white text-red-600 px-4 py-2 font-black uppercase hover:bg-red-600 hover:text-white">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminExperiences;
