
import { useState } from 'react'

const loginFeatures = [
  {
    number: '01',
    title: 'Pick up where you left off',
    description: 'Your submitted problems and their latest updates, all in one place.',
  },
  {
    number: '02',
    title: 'Stay in the loop',
    description: 'Keep track of reviewer feedback and submission progress.',
  },
  {
    number: '03',
    title: 'Everything within reach',
    description: 'Return to your previous reports whenever you need them.',
  },
]

const registerFeatures = [
  {
    number: '01',
    title: 'Make your voice count',
    description: 'Create a space where your problems can be heard and reviewed.',
  },
  {
    number: '02',
    title: 'Follow every step',
    description: 'Stay connected with updates throughout the review process.',
  },
  {
    number: '03',
    title: 'Build your history',
    description: 'Keep your submissions organised and easy to revisit.',
  },
]

const passwordRules = [
  (value) => value.length >= 8,
  (value) => /[A-Z]/.test(value),
  (value) => /[a-z]/.test(value),
  (value) => /[0-9]/.test(value),
  (value) => /[^A-Za-z0-9\s]/.test(value),
]

function BrandPanel({ isRegister }) {
  const features = isRegister ? registerFeatures : loginFeatures

  return (
    <section className="relative flex flex-col justify-between overflow-hidden bg-[#102f34] px-6 py-5 sm:px-8 lg:px-9 lg:py-6">
      <div className="pointer-events-none absolute -right-24 top-12 h-64 w-64 rounded-full bg-[#65d9c9]/[0.07] blur-[80px]" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-48 w-48 rounded-full bg-[#65d9c9]/[0.045] blur-[70px]" />

      <div className="relative z-10 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-gradient-to-br from-[#f4f4e5] to-[#b8d6c6] font-serif text-sm font-bold italic text-[#102d31] shadow-lg">
          DS
        </span>
        <div>
          <p className="font-serif text-xs italic text-[#edf3e9]">
            Desperately Seeking Bot
          </p>
          <p className="mt-1 text-[8px] tracking-[0.19em] text-[#83aaa0]">
            PROBLEM & REVIEW PORTAL
          </p>
        </div>
      </div>

      <div
        key={isRegister ? 'register-copy' : 'login-copy'}
        className="auth-copy-enter relative z-10 my-5"
      >
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-9 bg-[#65d9c9]" />
          <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#65d9c9]">
            {isRegister ? 'A new beginning' : 'Welcome to your workspace'}
          </span>
        </div>

        <h1 className="max-w-[390px] font-serif text-[30px] italic leading-[1.2] tracking-[-0.8px] text-[#edf3e9] sm:text-[33px] lg:text-[35px]">
          {isRegister ? (
            <>
              Start your journey.
              <span className="mt-1 block text-[#8fd9c9]">
                Make every voice matter.
              </span>
            </>
          ) : (
            <>
              Your problems.
              <span className="mt-1 block text-[#8fd9c9]">
                Your progress. Your space.
              </span>
            </>
          )}
        </h1>

        <p className="mt-4 max-w-[330px] text-[10px] leading-[1.8] text-[#b5cbc3]">
          {isRegister
            ? 'Create your personal account and bring your submissions, review progress, and important updates together in one place.'
            : 'Welcome back. Continue following your submissions, check review feedback, and keep everything organised in one place.'}
        </p>

        <div className="mt-6 space-y-4">
          {features.map((feature) => (
            <div key={feature.number} className="group flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#65d9c9]/25 bg-[#65d9c9]/[0.07] font-mono text-[9px] text-[#65d9c9] transition-all duration-300 group-hover:border-[#65d9c9]/60 group-hover:bg-[#65d9c9]/15">
                {feature.number}
              </span>
              <div className="pt-0.5">
                <p className="text-[10px] font-semibold tracking-wide text-[#e4eee7]">
                  {feature.title}
                </p>
                <p className="mt-1 max-w-[265px] text-[9px] leading-[1.6] text-[#9ebbb1]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center gap-2 border-t border-white/[0.09] pt-3">
        <span className="h-1.5 w-1.5 rounded-full bg-[#65d9c9] shadow-[0_0_10px_#65d9c9]" />
        <p className="font-serif text-[9px] italic text-[#8ca9a1]">
          {isRegister
            ? 'Your journey towards better experiences starts here.'
            : 'Good to have you back. Your workspace awaits.'}
        </p>
      </div>
    </section>
  )
}

function EyeIcon({ visible }) {
  return visible ? (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[17px] w-[17px]"
    >
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      <path d="m3 3 18 18" />
    </svg>
  ) : (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[17px] w-[17px]"
    >
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

export default function Auth() {
  const [mode, setMode] = useState('login')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')

  const isRegister = mode === 'register'
  const passwordChecks = passwordRules.map((rule) => rule(password))
  const isStrongPassword = passwordChecks.every(Boolean)

  const switchMode = (nextMode) => {
    if (nextMode === mode) return

    setMode(nextMode)
    setMessage('')
    setPassword('')
    setShowPassword(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (isRegister && !fullName.trim()) {
      setMessage('Please enter your full name.')
      return
    }

    if (!email.trim() || !password.trim()) {
      setMessage('Please complete all required fields.')
      return
    }

    if (isRegister && !isStrongPassword) {
      setMessage('Please meet all password requirements.')
      return
    }

    setMessage(
      'Your form is ready. Authentication will be connected to the backend later.'
    )
  }

  const handleGoogle = () => {
    setMessage('Google authentication will be connected later.')
  }

  return (
    <main className="bg-[#071b1e] px-4 py-5 sm:px-6 sm:py-6 lg:h-[calc(100vh-76px)] lg:min-h-0 lg:overflow-hidden lg:py-3">
      <style>{`
        .auth-flip-stage {
          perspective: 1400px;
        }

        @keyframes authFlipForward {
          0% {
            opacity: 0;
            transform: rotateY(-75deg) translateX(18px) scale(.96);
          }
          100% {
            opacity: 1;
            transform: rotateY(0deg) translateX(0) scale(1);
          }
        }

        @keyframes authFlipBackward {
          0% {
            opacity: 0;
            transform: rotateY(75deg) translateX(-18px) scale(.96);
          }
          100% {
            opacity: 1;
            transform: rotateY(0deg) translateX(0) scale(1);
          }
        }

        @keyframes ambientGlow {
          0%, 100% {
            opacity: .45;
            transform: scale(1);
          }
          50% {
            opacity: .85;
            transform: scale(1.12);
          }
        }

        .auth-flip-forward {
          transform-origin: center;
          backface-visibility: hidden;
          animation: authFlipForward .65s cubic-bezier(.2,.75,.25,1) both;
        }

        .auth-flip-backward {
          transform-origin: center;
          backface-visibility: hidden;
          animation: authFlipBackward .65s cubic-bezier(.2,.75,.25,1) both;
        }

        .auth-copy-enter {
          animation: authFlipForward .55s cubic-bezier(.2,.75,.25,1) both;
        }

        .auth-ambient {
          animation: ambientGlow 7s ease-in-out infinite;
        }

        .auth-glass-input {
          background: rgba(4, 29, 31, .48);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: border-color .25s, background .25s, box-shadow .25s;
        }

        .auth-glass-input:focus {
          background: rgba(8, 42, 43, .72);
          border-color: rgba(101, 217, 201, .85);
          box-shadow: 0 0 0 3px rgba(101, 217, 201, .09);
        }

        @media (prefers-reduced-motion: reduce) {
          .auth-flip-forward,
          .auth-flip-backward,
          .auth-copy-enter,
          .auth-ambient {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto grid w-full max-w-[1160px] overflow-hidden rounded-xl border border-[#65d9c9]/15 shadow-[0_25px_80px_rgba(0,0,0,.25)] md:grid-cols-[44%_56%] lg:h-full">
        <BrandPanel isRegister={isRegister} />

        <section className="relative isolate flex items-center justify-center overflow-hidden bg-[#0a2528] px-4 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-3">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(46,132,121,.23),transparent_65%)]" />
          <div className="auth-ambient pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#39b9a5]/[0.12] blur-[95px]" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#65d9c9]/[0.045] via-transparent to-[#8cb9a7]/[0.06]" />

          <div className="auth-flip-stage relative w-full max-w-[390px]">
            <div className="relative w-full rounded-[22px] border border-[#a0e5d5]/25 bg-gradient-to-br from-[#214b4b]/80 via-[#143a3c]/85 to-[#0d292e]/90 p-px shadow-[0_25px_65px_rgba(0,0,0,.32),0_0_40px_rgba(101,217,201,.08)] backdrop-blur-2xl">
              <div className="relative overflow-hidden rounded-[21px] bg-[linear-gradient(145deg,rgba(29,70,69,.94),rgba(13,42,46,.96)_55%,rgba(10,34,39,.97))] px-5 py-4 sm:px-7 sm:py-5">
                <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-[#9cebd9]/[0.10] blur-[65px]" />
                <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#c5fff0]/65 to-transparent" />

                <div className="relative z-10 mb-3 flex rounded-full border border-[#8ddacb]/10 bg-[#061e21]/75 p-1 shadow-inner">
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className={`flex-1 rounded-full py-2 text-[10px] font-medium transition-all duration-500 ${
                      !isRegister
                        ? 'bg-gradient-to-b from-[#f6f4e8] to-[#dce8d7] text-[#102d31] shadow-[0_3px_16px_rgba(229,235,216,.18)]'
                        : 'text-[#a3c1b8] hover:text-white'
                    }`}
                  >
                    Sign In
                  </button>

                  <button
                    type="button"
                    onClick={() => switchMode('register')}
                    className={`flex-1 rounded-full py-2 text-[10px] font-medium transition-all duration-500 ${
                      isRegister
                        ? 'bg-gradient-to-b from-[#f6f4e8] to-[#dce8d7] text-[#102d31] shadow-[0_3px_16px_rgba(229,235,216,.18)]'
                        : 'text-[#a3c1b8] hover:text-white'
                    }`}
                  >
                    Register
                  </button>
                </div>

                <div
                  key={mode}
                  className={`relative z-10 ${
                    isRegister ? 'auth-flip-forward' : 'auth-flip-backward'
                  }`}
                >
                  <div className="mb-3">
                    <p className="mb-1 text-[8px] font-semibold uppercase tracking-[.2em] text-[#65d9c9]">
                      {isRegister ? 'GET STARTED' : 'YOUR WORKSPACE'}
                    </p>

                    <h2 className="font-serif text-[20px] italic text-[#f0f3e9]">
                      {isRegister ? 'Create your account' : 'Welcome back'}
                    </h2>

                    <p className="mt-1 text-[9px] leading-[1.6] text-[#b0c9c0]">
                      {isRegister
                        ? 'A few details to get your personal workspace started.'
                        : 'Your submissions and review updates are waiting for you.'}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-2.5">
                    {isRegister && (
                      <div>
                        <label
                          htmlFor="fullName"
                          className="mb-1 block text-[9px] font-medium text-[#d1e2d9]"
                        >
                          Full name
                        </label>

                        <input
                          id="fullName"
                          type="text"
                          autoComplete="name"
                          placeholder="Enter your full name"
                          value={fullName}
                          onChange={(event) => setFullName(event.target.value)}
                          className="auth-glass-input w-full rounded-lg border border-[#7eb7ac]/25 px-3.5 py-2 text-[10px] text-white outline-none placeholder:text-[#819f96]"
                          required
                        />
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1 block text-[9px] font-medium text-[#d1e2d9]"
                      >
                        Email address
                      </label>

                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className="auth-glass-input w-full rounded-lg border border-[#7eb7ac]/25 px-3.5 py-2 text-[10px] text-white outline-none placeholder:text-[#819f96]"
                        required
                      />
                    </div>

                    <div>
                      <div className="mb-1 flex items-center justify-between">
                        <label
                          htmlFor="password"
                          className="text-[9px] font-medium text-[#d1e2d9]"
                        >
                          Password
                        </label>

                        {!isRegister && (
                          <button
                            type="button"
                            onClick={() =>
                              setMessage(
                                'Password recovery will be connected later.'
                              )
                            }
                            className="text-[8px] text-[#72e2cf] hover:text-white"
                          >
                            Forgot password?
                          </button>
                        )}
                      </div>

                      <div className="relative">
                        <input
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete={
                            isRegister ? 'new-password' : 'current-password'
                          }
                          placeholder={
                            isRegister
                              ? 'Create a strong password'
                              : 'Enter your password'
                          }
                          value={password}
                          onChange={(event) =>
                            setPassword(event.target.value)
                          }
                          className="auth-glass-input w-full rounded-lg border border-[#7eb7ac]/25 py-2 pl-3.5 pr-11 text-[10px] text-white outline-none placeholder:text-[#819f96]"
                          required
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setShowPassword((previous) => !previous)
                          }
                          aria-label={
                            showPassword ? 'Hide password' : 'Show password'
                          }
                          aria-pressed={showPassword}
                          className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-lg text-[#a8c8bd] transition-colors hover:text-[#65d9c9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#65d9c9]"
                        >
                          <EyeIcon visible={showPassword} />
                        </button>
                      </div>

                      {isRegister && (
                        <p className="mt-1 text-[8px] leading-tight text-[#9ebbb1]">
                          (At least 8 characters, including uppercase,
                          lowercase, number & special character.)
                        </p>
                      )}
                    </div>

                    {message && (
                      <p
                        role="status"
                        className="rounded-lg border border-[#65d9c9]/20 bg-[#65d9c9]/10 px-3 py-1.5 text-[9px] leading-relaxed text-[#c1f1e4]"
                      >
                        {message}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full rounded-full border border-white/30 bg-gradient-to-b from-[#f6f4e8] to-[#dce8d7] py-2 text-[10px] font-semibold text-[#102d31] shadow-[0_5px_20px_rgba(229,235,216,.12)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_26px_rgba(101,217,201,.22)] active:translate-y-0"
                    >
                      {isRegister ? 'Create account' : 'Sign In'}
                    </button>
                  </form>

                  <div className="my-3 flex items-center gap-3">
                    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#6a9187]/50" />
                    <span className="whitespace-nowrap text-[8px] tracking-wide text-[#a0bdb3]">
                      OR CONTINUE WITH
                    </span>
                    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#6a9187]/50" />
                  </div>

                  <button
                    type="button"
                    onClick={handleGoogle}
                    className="flex w-full items-center justify-center gap-2.5 rounded-full border border-[#8acabd]/30 bg-[#b5e6d5]/[0.035] py-2 text-[9px] text-[#e0eee6] transition-all duration-300 hover:border-[#65d9c9]/65 hover:bg-[#65d9c9]/10"
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 48 48"
                      aria-hidden="true"
                    >
                      <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 3.05 13.22l7.98 6.19C12.92 13.72 18.02 9.5 24 9.5Z"
                      />
                      <path
                        fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.18l7.28 5.65c4.25-3.92 7.5-9.72 7.5-17.3Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M10.99 28.59A14.4 14.4 0 0 1 10.22 24c0-1.6.28-3.14.77-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.51 2.59 10.78l8.4-6.19Z"
                      />
                      <path
                        fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.9-5.78l-7.28-5.65c-2.02 1.35-4.6 2.15-8.62 2.15-5.98 0-11.08-4.22-12.97-9.91l-8.4 6.19C6.51 43.62 14.62 48 24 48Z"
                      />
                    </svg>
                    Continue with Google
                  </button>

                  <p className="mt-3 text-center text-[8px] text-[#a4bdb4]">
                    {isRegister
                      ? 'Already part of the community? '
                      : 'New to the community? '}

                    <button
                      type="button"
                      onClick={() =>
                        switchMode(isRegister ? 'login' : 'register')
                      }
                      className="font-semibold text-[#72e2cf] transition-colors hover:text-white"
                    >
                      {isRegister ? 'Sign in here' : 'Create your account'}
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
