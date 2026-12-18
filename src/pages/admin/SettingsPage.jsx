import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Lock, Mail, UserPlus } from 'lucide-react'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import Select from '../../components/ui/Select'
import Switch from '../../components/ui/Switch'
import Tabs from '../../components/ui/Tabs'
import TextField from '../../components/ui/TextField'
import SegmentedControl from '../../components/ui/SegmentedControl'
import { useToast } from '../../components/ui/toast/toastContext'
import PageTitle from '../../components/admin/shared/PageTitle'
import { useAdmin } from '../../context/admin/adminContext'
import { CURRENT_ADMIN, TEAM } from '../../constants/admin'
import { AI_MODELS, TIMEZONES, TONES } from '../../data/admin/settings'
import { inviteTeamMember, saveSettings } from '../../services/adminService'
import { ease, stagger, swap } from '../../lib/motion'

const SECTIONS = [
  { value: 'profile', label: 'Profile' },
  { value: 'notifications', label: 'Notifications' },
  { value: 'ai', label: 'AI analysis' },
  { value: 'team', label: 'Team' },
]

const CONFIDENCE = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Section({ title, description, children }) {
  return (
    <div className="grid gap-4 border-b border-line py-6 last:border-b-0 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10">
      <div>
        <h3 className="text-sm font-semibold text-ink">{title}</h3>
        {description && <p className="mt-1 text-[13px] text-ink-3">{description}</p>}
      </div>
      <div className="space-y-5">{children}</div>
    </div>
  )
}

function ProfileSettings({ value, onChange }) {
  const set = (key) => (v) => onChange({ ...value, [key]: v })
  return (
    <>
      <Section title="Your profile" description="Shown to teammates on assignments and in the activity log.">
        <div className="flex items-center gap-4">
          <Avatar name={value.name || '?'} size="md" className="size-14 text-lg" />
          <div className="text-[13px] text-ink-3">
            <p className="font-semibold text-ink">{CURRENT_ADMIN.role}</p>
            Initials are used as your avatar.
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Display name"
            value={value.name}
            onChange={(e) => set('name')(e.target.value)}
            error={value.name.trim() ? '' : 'Name is required'}
          />
          <TextField
            label="Work email"
            type="email"
            value={value.email}
            onChange={(e) => set('email')(e.target.value)}
            error={EMAIL_RE.test(value.email) ? '' : 'Enter a valid email address'}
          />
        </div>
      </Section>
      <Section title="Region" description="Used for timestamps and the daily digest.">
        <Select label="Time zone" value={value.timezone} options={TIMEZONES} onChange={set('timezone')} className="max-w-sm" />
      </Section>
    </>
  )
}

function NotificationSettings({ value, onChange }) {
  const set = (key) => (v) => onChange({ ...value, [key]: v })
  return (
    <Section title="Email notifications" description="Choose what reaches your inbox. In-app notifications are always on.">
      <Switch
        label="New submissions"
        description="An email for each new problem in your categories."
        checked={value.newSubmission}
        onChange={set('newSubmission')}
      />
      <Switch
        label="AI analysis failures"
        description="Know right away when a case needs a fully manual review."
        checked={value.aiFailure}
        onChange={set('aiFailure')}
      />
      <Switch
        label="Assigned to me"
        description="When a teammate assigns a case to you."
        checked={value.assignedToMe}
        onChange={set('assignedToMe')}
      />
      <Switch
        label="Daily digest"
        description="A 9 AM summary of the queue and yesterday's decisions."
        checked={value.dailyDigest}
        onChange={set('dailyDigest')}
      />
    </Section>
  )
}

function AiSettings({ value, onChange }) {
  const set = (key) => (v) => onChange({ ...value, [key]: v })
  return (
    <>
      <Section title="Automatic analysis" description="The AI drafts an initial analysis the moment a problem is submitted.">
        <Switch
          label="Analyse new submissions automatically"
          description="Turn off to run the AI manually from each case."
          checked={value.autoAnalyse}
          onChange={set('autoAnalyse')}
        />
        <Select
          label="Model"
          value={value.model}
          options={AI_MODELS}
          onChange={set('model')}
          renderOption={(o) => (
            <span className="flex w-full items-center justify-between gap-3">
              {o.label}
              <span className="text-xs text-ink-3">{o.provider}</span>
            </span>
          )}
          className="max-w-sm"
        />
        <p className="text-xs text-ink-3">API keys are stored on the server and are never sent to the browser.</p>
      </Section>
      <Section title="Drafting" description="Controls the reply draft reviewers can insert into a decision.">
        <div>
          <p className="mb-1.5 text-[13px] font-medium text-ink-2">Minimum confidence to offer a draft</p>
          <SegmentedControl label="Minimum confidence" options={CONFIDENCE} value={value.minConfidence} onChange={set('minConfidence')} />
        </div>
        <Select label="Tone of voice" value={value.tone} options={TONES} onChange={set('tone')} className="max-w-sm" />
      </Section>
      <Section title="Manual review notice" description="Required on every result page.">
        <div className="flex items-start gap-3 rounded-xl border border-line bg-surface-2/60 p-4">
          <Lock className="mt-0.5 size-4 shrink-0 text-ink-3" aria-hidden />
          <p className="text-[13px] text-ink-2">
            Users are always told that the AI response is an initial analysis and that the team will review their
            submission and send the final result. This can’t be turned off.
          </p>
        </div>
      </Section>
    </>
  )
}

function TeamSettings() {
  const toast = useToast()
  const [members, setMembers] = useState(TEAM.map((m) => ({ ...m, email: `${m.id}@dsb.team` })))
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [inviting, setInviting] = useState(false)

  const invite = async (event) => {
    event.preventDefault()
    if (!EMAIL_RE.test(email)) {
      setError('Enter a valid email address')
      return
    }
    if (members.some((m) => m.email === email)) {
      setError('That person is already on the team')
      return
    }
    setInviting(true)
    const member = await inviteTeamMember(email)
    setMembers((list) => [...list, member])
    setInviting(false)
    setEmail('')
    toast({ title: 'Invitation sent', description: `${email} will get an email to join.` })
  }

  return (
    <Section title="Support team" description="Everyone who can review cases and publish decisions.">
      <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line">
        <AnimatePresence initial={false}>
          {members.map((member) => (
            <motion.li
              key={member.id}
              layout
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3, ease }}
              className="flex items-center gap-3 px-4 py-3"
            >
              <Avatar name={member.name} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">
                  {member.name}
                  {member.id === CURRENT_ADMIN.id && <span className="ml-1.5 font-normal text-ink-3">(you)</span>}
                </p>
                <p className="truncate text-xs text-ink-3">{member.email}</p>
              </div>
              {member.pending ? <Badge tone="amber" dot>Invited</Badge> : <Badge>{member.role}</Badge>}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <form onSubmit={invite} className="flex flex-col gap-2 sm:flex-row sm:items-start" noValidate>
        <TextField
          placeholder="name@dsb.team"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setError('')
          }}
          error={error}
          aria-label="Email to invite"
          className="flex-1"
        />
        <Button type="submit" variant="primary" icon={UserPlus} loading={inviting} size="lg">
          Invite
        </Button>
      </form>
      <p className="flex items-center gap-1.5 text-xs text-ink-3">
        <Mail className="size-3.5" aria-hidden />
        Invites expire after 7 days.
      </p>
    </Section>
  )
}

export default function SettingsPage() {
  const toast = useToast()
  const { settings, updateSettings } = useAdmin()
  const [tab, setTab] = useState('profile')
  const [draft, setDraft] = useState(settings)
  const [saving, setSaving] = useState(false)

  const dirty = JSON.stringify(draft) !== JSON.stringify(settings)
  const invalid = !draft.profile.name.trim() || !EMAIL_RE.test(draft.profile.email)
  const setPart = (key) => (value) => setDraft((d) => ({ ...d, [key]: value }))

  const save = async () => {
    setSaving(true)
    try {
      const saved = await saveSettings(draft)
      const modelChanged = saved.ai.model !== settings.ai.model
      updateSettings(
        saved,
        modelChanged
          ? `changed the AI model to ${AI_MODELS.find((m) => m.value === saved.ai.model).label}`
          : 'updated workspace settings',
      )
      toast({ title: 'Settings saved' })
    } catch {
      toast({ title: 'Couldn’t save settings', description: 'Please try again.', tone: 'error' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <motion.div variants={stagger(0.08)} initial="hidden" animate="show" className="space-y-6 pb-20">
      <PageTitle title="Settings" description="Your profile, notifications and how the AI assists your team." />

      <Card className="overflow-hidden">
        <div className="border-b border-line px-5">
          <Tabs label="Settings sections" options={SECTIONS} value={tab} onChange={setTab} />
        </div>
        <div className="px-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={tab} {...swap}>
              {tab === 'profile' && <ProfileSettings value={draft.profile} onChange={setPart('profile')} />}
              {tab === 'notifications' && (
                <NotificationSettings value={draft.notifications} onChange={setPart('notifications')} />
              )}
              {tab === 'ai' && <AiSettings value={draft.ai} onChange={setPart('ai')} />}
              {tab === 'team' && <TeamSettings />}
            </motion.div>
          </AnimatePresence>
        </div>
      </Card>

      {/* Unsaved-changes bar */}
      <AnimatePresence>
        {dirty && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease } }}
            exit={{ opacity: 0, y: 24, transition: { duration: 0.2 } }}
            className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-xl items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-3 pl-5 shadow-pop lg:left-64"
            role="region"
            aria-label="Unsaved changes"
          >
            <p className="text-sm font-medium text-ink">You have unsaved changes</p>
            <div className="flex gap-2">
              <Button variant="ghost" onClick={() => setDraft(settings)} disabled={saving}>
                Discard
              </Button>
              <Button variant="primary" onClick={save} loading={saving} disabled={invalid}>
                Save changes
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
