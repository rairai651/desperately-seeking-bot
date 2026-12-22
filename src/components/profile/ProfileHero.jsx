import { Link } from 'react-router-dom'
import ProfileIcon from './ProfileIcon'

function StatTile({ value, label, icon, tone }) {
  return (
    <div className="dsp-stat">
      <div className="flex items-start justify-between gap-2">
        <span className={`dsp-stat__value dsp-tone-${tone}`}>{value}</span>
        <ProfileIcon name={icon} className={`h-3.5 w-3.5 dsp-tone-${tone}`} />
      </div>
      <p className="mt-1 text-[11px] text-teal-50/55">{label}</p>
    </div>
  )
}

export default function ProfileHero({ user, stats }) {
  return (
    <>
      <section className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-teal-300/80">My profile</p>
          <h1 className="mt-3 font-editorial-accent italic text-[44px] leading-[1.05] text-[#e8efe3] sm:text-6xl lg:text-[68px]">
            Welcome back, {user.firstName}.
          </h1>
          <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-teal-50/70">
            Track every problem you&apos;ve submitted and read the final verdicts from our review team.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 md:pb-1">
          <button type="button" className="dsp-btn dsp-btn--ghost">
            Edit profile
          </button>
          <Link to="/submit" className="dsp-btn dsp-btn--cream">
            <span>Submit a new problem</span>
            <span className="dsp-btn__arrow">
              <ProfileIcon name="arrow" className="h-3.5 w-3.5" strokeWidth={2.2} />
            </span>
          </Link>
        </div>
      </section>

      <section className="dsp-glass dsp-profile-card mt-8 overflow-hidden rounded-[22px]">
        <div className="dsp-banner" aria-hidden="true" />

        <div className="flex flex-col gap-6 px-5 pb-5 pt-5 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-5">
            <div className="dsp-avatar -mt-12 sm:-mt-14" aria-label={`${user.name} avatar`}>
              <span className="font-editorial-accent italic text-3xl text-[#dff3ee]">{user.initials}</span>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-[19px] font-semibold tracking-tight text-white">{user.name}</h2>
                {user.verified && (
                  <span className="dsp-chip dsp-chip--green">
                    <ProfileIcon name="check" className="h-3 w-3" />
                    Verified member
                  </span>
                )}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] text-teal-50/65">
                <span className="inline-flex items-center gap-1.5">
                  <ProfileIcon name="mail" className="h-3.5 w-3.5 opacity-70" />
                  {user.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ProfileIcon name="pin" className="h-3.5 w-3.5 opacity-70" />
                  {user.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ProfileIcon name="calendar" className="h-3.5 w-3.5 opacity-70" />
                  Member since {user.memberSince}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:min-w-[480px]">
            <StatTile value={stats.total} label="Total submitted" icon="inbox" tone="neutral" />
            <StatTile value={stats.review} label="In review" icon="clock" tone="blue" />
            <StatTile value={stats.resolved} label="Resolved" icon="check" tone="green" />
            <StatTile value={user.avgVerdictTime} label="Avg. verdict time" icon="trend" tone="teal" />
          </div>
        </div>
      </section>
    </>
  )
}
