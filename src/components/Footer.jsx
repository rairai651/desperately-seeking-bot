import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div className="space-y-2">
          <p className="font-bold text-slate-900 text-base">Desperately Seeking Bot</p>
          <p className="leading-relaxed">
            AI-powered problem intake with human-in-the-loop manual review for
            final outcomes.
          </p>
        </div>

        <div className="space-y-2">
          <p className="font-semibold text-slate-900">Quick Links</p>
          <ul className="space-y-1.5">
            <li><Link to="/" className="hover:text-slate-900">Home</Link></li>
            <li><Link to="/submit" className="hover:text-slate-900">Submit Problem</Link></li>
            <li><Link to="/result" className="hover:text-slate-900">Result &amp; Chat</Link></li>
            <li><Link to="/archives" className="hover:text-slate-900">Problem Archives</Link></li>
          </ul>
        </div>

        <div className="space-y-2">
          <p className="font-semibold text-slate-900">Notice</p>
          <p className="text-xs leading-relaxed text-slate-500">
            AI responses are initial analyses only and do not constitute final
            decisions until manually reviewed by the team.
          </p>
        </div>
      </div>

      <div className="border-t border-slate-100 py-4 px-4 sm:px-6 text-center text-xs text-slate-500">
        Desperately Seeking Bot · Web Development &amp; CMS Wing
      </div>
    </footer>
  )
}
