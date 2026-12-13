import { useEffect, useState } from 'react';
import axiosClient, { getErrorMessage, getFieldErrors } from '../../api/axiosClient';
import { useToast } from '../../components/admin/Toast';
import FileUpload from '../../components/admin/FileUpload';
import { clearPortfolioCache } from '../../hooks/usePortfolioData';
import { Checkbox, Loading, PageHeader, PrimaryButton, TextArea, TextInput } from '../../components/admin/fields';

const EMPTY = {
  id: '', name: '', title: '', bio: '', email: '', phone: '', location: '', avatar: '', resumeLink: '',
  availableForWork: true, github: '', linkedin: '', twitter: '', website: '',
};

const AdminAbout = () => {
  const toast = useToast();
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    axiosClient
      .get('/about')
      .then((res) => {
        const d = res.data.data?.[0];
        if (!d) return;
        setForm({
          ...EMPTY,
          id: d._id,
          name: d.name || '',
          title: d.title || '',
          bio: d.bio || '',
          email: d.email || '',
          phone: d.phone || '',
          location: d.location || '',
          avatar: d.avatar || '',
          resumeLink: d.resumeLink || '',
          availableForWork: d.availableForWork !== false,
          github: d.socialLinks?.github || '',
          linkedin: d.socialLinks?.linkedin || '',
          twitter: d.socialLinks?.twitter || '',
          website: d.socialLinks?.website || '',
        });
      })
      .catch((err) => toast.error(getErrorMessage(err, 'Could not load profile')))
      .finally(() => setLoading(false));
  }, [toast]);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});
    const { id, github, linkedin, twitter, website, ...rest } = form;
    const payload = { ...rest, socialLinks: { github, linkedin, twitter, website } };
    try {
      const res = id ? await axiosClient.put(`/about/${id}`, payload) : await axiosClient.post('/about', payload);
      setForm((f) => ({ ...f, id: res.data.data._id }));
      clearPortfolioCache();
      toast.success('Profile saved');
    } catch (err) {
      setErrors(getFieldErrors(err));
      toast.error(getErrorMessage(err, 'Could not save profile'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="font-mono text-black">
      <PageHeader title="About Me" subtitle={form.id ? 'Shown in the hero of every theme' : 'Fill this in first: your site stays hidden until it exists'} />

      <form onSubmit={submit} className="bg-white border-4 border-black p-6 sm:p-10 shadow-[8px_8px_0px_0px_#000000] space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <TextInput label="Full Name" value={form.name} onChange={set('name')} required error={errors.name} />
          <TextInput label="Headline / Title" placeholder="Full Stack Developer" value={form.title} onChange={set('title')} required error={errors.title} />
        </div>
        <TextArea label="Bio" rows={5} value={form.bio} onChange={set('bio')} required error={errors.bio} hint="2–4 sentences about what you do and what you're great at" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t-4 border-black pt-8">
          <FileUpload label="Profile Photo" value={form.avatar} onChange={(avatar) => setForm({ ...form, avatar })} />
          <FileUpload label="Resume (PDF)" kind="pdf" value={form.resumeLink} onChange={(resumeLink) => setForm({ ...form, resumeLink })} hint="Visitors get a Resume download button" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t-4 border-black pt-8">
          <TextInput label="Email" type="email" value={form.email} onChange={set('email')} error={errors.email} />
          <TextInput label="Phone" type="tel" value={form.phone} onChange={set('phone')} />
          <TextInput label="Location" placeholder="City, Country / Remote" value={form.location} onChange={set('location')} />
        </div>
        <Checkbox label="Available for work" checked={form.availableForWork} onChange={set('availableForWork')} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t-4 border-black pt-8">
          <TextInput label="GitHub URL" type="url" value={form.github} onChange={set('github')} error={errors['socialLinks.github']} />
          <TextInput label="LinkedIn URL" type="url" value={form.linkedin} onChange={set('linkedin')} error={errors['socialLinks.linkedin']} />
          <TextInput label="Twitter / X URL" type="url" value={form.twitter} onChange={set('twitter')} error={errors['socialLinks.twitter']} />
          <TextInput label="Website URL" type="url" value={form.website} onChange={set('website')} error={errors['socialLinks.website']} />
        </div>

        <PrimaryButton type="submit" disabled={saving} className="w-full text-xl py-4">{saving ? 'Saving…' : 'Save Profile'}</PrimaryButton>
      </form>
    </div>
  );
};

export default AdminAbout;
