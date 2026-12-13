import { useState } from 'react';
import { useAdminResource } from '../../hooks/useAdminResource';
import { assetUrl } from '../../api/axiosClient';
import FileUpload from '../../components/admin/FileUpload';
import {
  Checkbox, EmptyState, Loading, PageHeader, PrimaryButton, SecondaryButton, TextArea, TextInput,
} from '../../components/admin/fields';

const EMPTY = { id: '', title: '', description: '', technologies: '', image: '', liveLink: '', repoLink: '', featured: false, order: 0 };

const AdminProjects = () => {
  const { items: projects, loading, saving, fieldErrors, setFieldErrors, save, remove } = useAdminResource('/projects', 'Project');
  const [form, setForm] = useState(null);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const edit = (p) =>
    setForm({
      ...EMPTY,
      ...p,
      id: p._id,
      technologies: (p.technologies || []).join(', '),
      image: p.image || '',
      liveLink: p.liveLink || '',
      repoLink: p.repoLink || '',
    });

  const close = () => {
    setForm(null);
    setFieldErrors({});
  };

  const submit = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      description: form.description,
      technologies: form.technologies.split(',').map((t) => t.trim()).filter(Boolean),
      image: form.image,
      liveLink: form.liveLink,
      repoLink: form.repoLink,
      featured: form.featured,
      order: Number(form.order) || 0,
    };
    if (await save(form.id, payload)) close();
  };

  if (loading) return <Loading />;

  return (
    <div className="font-mono text-black">
      <PageHeader
        title="Projects"
        subtitle="Featured projects show first, then by order"
        action={!form && <PrimaryButton onClick={() => setForm(EMPTY)}>+ Add Project</PrimaryButton>}
      />

      {form ? (
        <div className="bg-white border-4 border-black p-6 sm:p-10 mb-8 shadow-[8px_8px_0px_0px_#ff00ff]">
          <h2 className="text-3xl font-black uppercase mb-8 border-b-4 border-black pb-4">{form.id ? 'Edit Project' : 'Add New Project'}</h2>
          <form onSubmit={submit} className="space-y-6">
            <TextInput label="Project Title" value={form.title} onChange={set('title')} required maxLength={150} error={fieldErrors.title} />
            <TextArea label="Description" value={form.description} onChange={set('description')} required error={fieldErrors.description} />
            <TextInput label="Technologies" hint="Comma separated, e.g. React, Node.js, MongoDB" value={form.technologies} onChange={set('technologies')} />
            <FileUpload label="Cover Image" value={form.image} onChange={(image) => setForm({ ...form, image })} hint="16:9 works best. JPG, PNG or WEBP, up to 5 MB." />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TextInput label="Live URL" type="url" placeholder="https://" value={form.liveLink} onChange={set('liveLink')} error={fieldErrors.liveLink} />
              <TextInput label="Source Code URL" type="url" placeholder="https://github.com/…" value={form.repoLink} onChange={set('repoLink')} error={fieldErrors.repoLink} />
            </div>
            <div className="flex flex-col sm:flex-row gap-6 sm:items-end">
              <Checkbox label="Featured" checked={form.featured} onChange={set('featured')} />
              <TextInput label="Order" type="number" min="0" className="sm:w-40" value={form.order} onChange={set('order')} hint="Lower shows first" />
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t-4 border-black">
              <PrimaryButton type="submit" disabled={saving} className="flex-1">{saving ? 'Saving…' : 'Save Project'}</PrimaryButton>
              <SecondaryButton onClick={close}>Cancel</SecondaryButton>
            </div>
          </form>
        </div>
      ) : projects.length === 0 ? (
        <EmptyState>No projects yet. Add your first one.</EmptyState>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj) => (
            <div key={proj._id} className="bg-white border-4 border-black p-6 hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[8px_8px_0px_0px_#000000] transition-all flex flex-col h-full relative">
              {proj.featured && <span className="absolute top-4 right-4 bg-[#ff00ff] text-white border-2 border-black px-2 text-xs font-black uppercase">Featured</span>}
              {proj.image && <img src={assetUrl(proj.image)} alt="" className="w-full aspect-video object-cover border-4 border-black mb-4" />}
              <div className="flex-1">
                <h3 className="text-2xl font-black uppercase mb-4 pr-20 break-words">{proj.title}</h3>
                <p className="font-medium text-gray-700 mb-6 border-l-4 border-[#00ff00] pl-4 line-clamp-4">{proj.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {proj.technologies.map((t) => (
                    <span key={t} className="px-2 py-1 bg-black text-white text-xs font-bold uppercase">{t}</span>
                  ))}
                </div>
                <p className="text-xs font-bold text-gray-500 mb-4">
                  {proj.liveLink ? 'LIVE ✓' : 'NO LIVE LINK'} · {proj.repoLink ? 'CODE ✓' : 'NO CODE LINK'}
                </p>
              </div>
              <div className="flex gap-3 pt-4 border-t-4 border-black">
                <button onClick={() => edit(proj)} className="flex-1 border-4 border-black bg-[#e5e5e5] px-4 py-2 font-black uppercase hover:bg-[#00ff00] transition-all">Edit</button>
                <button onClick={() => remove(proj._id)} className="flex-1 border-4 border-black bg-white text-red-600 hover:text-white px-4 py-2 font-black uppercase hover:bg-red-600 transition-all">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminProjects;
