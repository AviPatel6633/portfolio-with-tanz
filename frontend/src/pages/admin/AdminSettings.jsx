import { useEffect, useState } from 'react';
import axiosClient, { getErrorMessage, getFieldErrors } from '../../api/axiosClient';
import { useToast } from '../../components/admin/Toast';
import FileUpload from '../../components/admin/FileUpload';
import { clearPortfolioCache } from '../../hooks/usePortfolioData';
import { Checkbox, Loading, PageHeader, PrimaryButton, TextArea, TextInput } from '../../components/admin/fields';

const THEMES = [
  { id: 'brutalist', name: 'Brutalist', desc: 'Bold, raw, high-contrast', swatch: 'bg-[#e5e5e5] border-black', dot: 'bg-[#ff00ff]' },
  { id: 'glass', name: 'Glass', desc: 'Soft glassmorphism, light/dark', swatch: 'bg-slate-900 border-blue-500', dot: 'bg-blue-500' },
  { id: 'cyberpunk', name: 'Cyberpunk', desc: 'Neon, terminal, futuristic', swatch: 'bg-[#050510] border-cyan-400', dot: 'bg-fuchsia-500' },
  { id: 'bento', name: 'Bento', desc: 'Clean, minimal grid', swatch: 'bg-[#f5f5f7] border-gray-300', dot: 'bg-blue-500' },
];

const SECTIONS = ['skills', 'experience', 'projects', 'contact'];

const Section = ({ title, children }) => (
  <section className="bg-white border-4 border-black p-6 sm:p-8 shadow-[8px_8px_0px_0px_#000000] space-y-6">
    <h2 className="text-2xl font-black uppercase border-b-4 border-black pb-3">{title}</h2>
    {children}
  </section>
);

const PasswordForm = () => {
  const toast = useToast();
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (form.newPassword !== form.confirm) return toast.error('New passwords do not match');
    setSaving(true);
    try {
      await axiosClient.put('/auth/password', { currentPassword: form.currentPassword, newPassword: form.newPassword });
      toast.success('Password updated');
      setForm({ currentPassword: '', newPassword: '', confirm: '' });
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not update password'));
    } finally {
      setSaving(false);
    }
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  return (
    <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
      <TextInput label="Current password" type="password" autoComplete="current-password" value={form.currentPassword} onChange={set('currentPassword')} required />
      <TextInput label="New password" type="password" autoComplete="new-password" minLength={8} value={form.newPassword} onChange={set('newPassword')} required hint="At least 8 characters" />
      <TextInput label="Confirm new password" type="password" autoComplete="new-password" minLength={8} value={form.confirm} onChange={set('confirm')} required />
      <PrimaryButton type="submit" disabled={saving} className="md:col-span-3">{saving ? 'Updating…' : 'Update Password'}</PrimaryButton>
    </form>
  );
};

const AdminSettings = () => {
  const toast = useToast();
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    axiosClient
      .get('/settings')
      .then((res) => setSettings(res.data.data))
      .catch((err) => toast.error(getErrorMessage(err, 'Could not load settings')));
  }, [toast]);

  if (!settings) return <Loading />;

  const set = (key) => (e) => setSettings({ ...settings, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const setSection = (key) => (e) => setSettings({ ...settings, sections: { ...settings.sections, [key]: e.target.checked } });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});
    try {
      const { activeTheme, siteTitle, seoDescription, ogImage, favicon, sections, showAdminLink, allowThemePreview, footerText } = settings;
      const res = await axiosClient.put('/settings', {
        activeTheme, siteTitle, seoDescription, ogImage, favicon, showAdminLink, allowThemePreview, footerText,
        sections: Object.fromEntries(SECTIONS.map((k) => [k, sections?.[k] !== false])),
      });
      setSettings(res.data.data);
      clearPortfolioCache();
      toast.success('Settings saved');
    } catch (err) {
      setErrors(getFieldErrors(err));
      toast.error(getErrorMessage(err, 'Could not save settings'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="font-mono text-black">
      <PageHeader title="Settings" subtitle="Theme, sections, SEO and account" accent="#00ff00" />

      <form onSubmit={submit} className="space-y-10">
        <Section title="Theme">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {THEMES.map((t) => {
              const active = settings.activeTheme === t.id;
              return (
                <div key={t.id} className={`border-4 border-black p-4 flex flex-col gap-3 ${active ? 'bg-[#00ff00] shadow-[6px_6px_0px_0px_#ff00ff]' : 'bg-white'}`}>
                  <div className={`h-20 border-4 ${t.swatch} flex items-end p-2`}>
                    <span className={`w-4 h-4 rounded-full ${t.dot}`} />
                  </div>
                  <div>
                    <h3 className="font-black uppercase text-lg">{t.name}</h3>
                    <p className="text-xs font-bold text-gray-600">{t.desc}</p>
                  </div>
                  <div className="flex gap-2 mt-auto">
                    <button type="button" onClick={() => setSettings({ ...settings, activeTheme: t.id })} className="flex-1 border-4 border-black px-2 py-1 font-black uppercase text-sm bg-black text-white hover:bg-[#ff00ff] disabled:bg-white disabled:text-black" disabled={active}>
                      {active ? 'Selected' : 'Use'}
                    </button>
                    <a href={`/theme/${t.id}`} target="_blank" rel="noopener noreferrer" className="border-4 border-black px-2 py-1 font-black uppercase text-sm bg-white hover:bg-[#e5e5e5]">
                      Preview
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-xs font-bold text-gray-500">Remember to press Save at the bottom. Previews use your live content.</p>
        </Section>

        <Section title="Sections">
          <p className="font-bold text-sm text-gray-600">Hide sections you are not ready to show. Empty sections are hidden automatically.</p>
          <div className="flex flex-wrap gap-4">
            {SECTIONS.map((k) => (
              <Checkbox key={k} label={`Show ${k}`} checked={settings.sections?.[k] !== false} onChange={setSection(k)} />
            ))}
          </div>
        </Section>

        <Section title="SEO & Sharing">
          <TextInput label="Site title" placeholder="Jane Doe | Full Stack Developer" value={settings.siteTitle || ''} onChange={set('siteTitle')} maxLength={120} hint="Browser tab and Google title. Defaults to “Name | Title”." error={errors.siteTitle} />
          <TextArea label="Meta description" rows={3} value={settings.seoDescription || ''} onChange={set('seoDescription')} maxLength={300} hint="Shown in Google results and link previews. Defaults to the start of your bio." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FileUpload label="Social share image" value={settings.ogImage} onChange={(ogImage) => setSettings({ ...settings, ogImage })} hint="1200×630 recommended. Defaults to your profile photo." />
            <FileUpload label="Favicon" value={settings.favicon} onChange={(favicon) => setSettings({ ...settings, favicon })} hint="Square PNG, 64×64 or larger" />
          </div>
        </Section>

        <Section title="Site options">
          <TextInput label="Footer text" placeholder="© 2026 Jane Doe" value={settings.footerText || ''} onChange={set('footerText')} maxLength={300} />
          <div className="flex flex-wrap gap-4">
            <Checkbox label="Show admin link on site" checked={!!settings.showAdminLink} onChange={set('showAdminLink')} />
            <Checkbox label="Allow theme previews (/theme)" checked={settings.allowThemePreview !== false} onChange={set('allowThemePreview')} />
          </div>
        </Section>

        <div className="sticky bottom-4 z-10">
          <PrimaryButton type="submit" disabled={saving} className="w-full text-xl py-4">{saving ? 'Saving…' : 'Save Settings'}</PrimaryButton>
        </div>
      </form>

      <div className="mt-12">
        <Section title="Change password">
          <PasswordForm />
        </Section>
      </div>
    </div>
  );
};

export default AdminSettings;
