import { useState } from 'react';
import { useAdminResource } from '../../hooks/useAdminResource';
import { EmptyState, Loading, PageHeader, PrimaryButton, SecondaryButton, Select, TextInput } from '../../components/admin/fields';

const SKILL_CATEGORIES = ['Frontend', 'Backend', 'Database', 'Tools', 'Design', 'Soft Skills', 'Other'];
const EMPTY = { id: '', name: '', category: 'Frontend', proficiency: '', order: 0 };

const AdminSkills = () => {
  const { items: skills, loading, saving, fieldErrors, setFieldErrors, save, remove } = useAdminResource('/skills', 'Skill');
  const [form, setForm] = useState(null);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const close = () => {
    setForm(null);
    setFieldErrors({});
  };

  const submit = async (e) => {
    e.preventDefault();
    const payload = { name: form.name, category: form.category, order: Number(form.order) || 0 };
    if (form.proficiency !== '' && form.proficiency !== undefined) payload.proficiency = Number(form.proficiency);
    if (await save(form.id, payload)) close();
  };

  if (loading) return <Loading />;

  const grouped = SKILL_CATEGORIES.map((c) => [c, skills.filter((s) => (s.category || 'Other') === c)]).filter(([, list]) => list.length);

  return (
    <div className="font-mono text-black">
      <PageHeader title="Skills" accent="#00ff00" action={!form && <PrimaryButton onClick={() => setForm(EMPTY)}>+ Add Skill</PrimaryButton>} />

      {form ? (
        <div className="bg-white border-4 border-black p-6 sm:p-10 mb-8 shadow-[8px_8px_0px_0px_#00ff00] max-w-2xl">
          <h2 className="text-3xl font-black uppercase mb-8 border-b-4 border-black pb-4">{form.id ? 'Edit Skill' : 'Add New Skill'}</h2>
          <form onSubmit={submit} className="space-y-6">
            <TextInput label="Name" value={form.name} onChange={set('name')} required maxLength={80} error={fieldErrors.name} />
            <Select label="Category" value={form.category} onChange={set('category')} options={SKILL_CATEGORIES} />
            <div className="grid grid-cols-2 gap-6">
              <TextInput label="Proficiency (1-100)" type="number" min="1" max="100" value={form.proficiency ?? ''} onChange={set('proficiency')} hint="Optional" error={fieldErrors.proficiency} />
              <TextInput label="Order" type="number" min="0" value={form.order} onChange={set('order')} hint="Lower shows first" />
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t-4 border-black">
              <PrimaryButton type="submit" disabled={saving} className="flex-1">{saving ? 'Saving…' : 'Save'}</PrimaryButton>
              <SecondaryButton onClick={close}>Cancel</SecondaryButton>
            </div>
          </form>
        </div>
      ) : skills.length === 0 ? (
        <EmptyState>No skills yet. Add the tools you work with.</EmptyState>
      ) : (
        <div className="space-y-10">
          {grouped.map(([category, list]) => (
            <section key={category}>
              <h2 className="inline-block bg-black text-[#00ff00] px-3 py-1 font-black uppercase mb-4">{category}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {list.map((skill) => (
                  <div key={skill._id} className="bg-white border-4 border-black p-4 flex justify-between items-center hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000000] transition-all">
                    <div>
                      <h3 className="font-black uppercase text-xl">{skill.name}</h3>
                      {skill.proficiency && <p className="text-sm font-bold">{skill.proficiency}%</p>}
                    </div>
                    <div className="flex flex-col gap-2">
                      <button onClick={() => setForm({ ...EMPTY, ...skill, id: skill._id })} className="px-3 py-1 border-2 border-black text-xs font-black uppercase hover:bg-[#00ff00]">Edit</button>
                      <button onClick={() => remove(skill._id)} className="px-3 py-1 border-2 border-black text-xs font-black uppercase hover:bg-red-500 hover:text-white">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminSkills;
