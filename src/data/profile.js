// Mock data for the User Profile page.
// Replace with real API / auth data when the backend is ready.

export const PROFILE_USER = {
  name: 'Ayesha Rahman',
  firstName: 'Ayesha',
  initials: 'AR',
  email: 'ayesha.rahman@gmail.com',
  location: 'Dhaka, Bangladesh',
  memberSince: 'March 2026',
  verified: true,
  avgVerdictTime: '31h',
}

// status: 'pending' | 'review' | 'ai_failed' | 'resolved'
export const SUBMISSIONS = [
  {
    id: 'DSB-2026-0142',
    title: 'Laptop overheats and shuts down during video calls',
    category: 'Technical · Hardware',
    icon: 'cpu',
    status: 'review',
    submitted: '2026-12-16',
    note: 'AI analysed · awaiting team',
    aiAnalysis:
      'Likely thermal throttling from blocked vents or dried thermal paste. Clean the fans, check for BIOS updates, and test the laptop on a hard, flat surface.',
  },
  {
    id: 'DSB-2026-0128',
    title: "Can't receive OTP SMS for bank app login",
    category: 'Account & Security',
    icon: 'lock',
    status: 'resolved',
    submitted: '2026-12-09',
    note: 'Final verdict published',
    aiAnalysis:
      'Check your SMS spam filter and Do-Not-Disturb settings, confirm signal strength, and re-register your number in the bank app.',
    verdict:
      "Your number was stored in an old format in the bank's system, so OTPs were never sent. We contacted the bank's support on your behalf and it has now been corrected. Restart the app and request a new OTP — it should arrive within 30 seconds.",
    reviewer: { name: 'Tanvir Hasan', initials: 'TH', role: 'Support Specialist', when: '11 Dec, 3:20 PM' },
    aiCorrection: 'AI analysis was partially correct — the team found the root cause.',
  },
  {
    id: 'DSB-2026-0117',
    title: 'Wi-Fi drops every evening in my apartment',
    category: 'Network',
    icon: 'wifi',
    status: 'resolved',
    submitted: '2026-12-02',
    note: 'Final verdict published',
    aiAnalysis:
      'Evening drops usually point to channel congestion from neighbouring routers. Try switching to a less crowded channel or the 5 GHz band.',
    verdict:
      'Your router was auto-selecting a crowded 2.4 GHz channel after 7 PM. Set the channel manually to 1 or 11, enable the 5 GHz band for nearby devices, and update the router firmware. Drops should stop within a day.',
    reviewer: { name: 'Nusrat Jahan', initials: 'NJ', role: 'Network Analyst', when: '4 Dec, 11:05 AM' },
    aiCorrection: 'AI analysis was correct — the team added the exact channel settings.',
  },
  {
    id: 'DSB-2026-0109',
    title: 'Course portal shows the wrong exam grade',
    category: 'Education',
    icon: 'cap',
    status: 'pending',
    submitted: '2026-11-27',
    note: 'Queued for review',
    aiAnalysis: null,
  },
  {
    id: 'DSB-2026-0094',
    title: 'Refund not received after cancelled order',
    category: 'Billing & Payments',
    icon: 'card',
    status: 'ai_failed',
    submitted: '2026-11-14',
    note: 'AI unavailable · team reviewing',
    aiAnalysis: null,
  },
  {
    id: 'DSB-2026-0081',
    title: 'Printer driver error after Windows 11 update',
    category: 'Technical · Software',
    icon: 'printer',
    status: 'resolved',
    submitted: '2026-11-05',
    note: 'Final verdict published',
    aiAnalysis:
      'The update likely replaced the printer driver with a generic one. Remove the printer, reinstall the manufacturer driver, and restart the print spooler.',
    verdict:
      'The Windows 11 update installed an incompatible class driver. Uninstall the device, download the latest driver from the manufacturer, and install it before reconnecting the printer. We tested the same steps on your model successfully.',
    reviewer: { name: 'Rafiq Ahmed', initials: 'RA', role: 'Hardware Support', when: '7 Nov, 5:40 PM' },
    aiCorrection: 'AI analysis was correct.',
  },
  {
    id: 'DSB-2026-0072',
    title: 'Mobile data speed throttled after 2 GB',
    category: 'Network',
    icon: 'wifi',
    status: 'resolved',
    submitted: '2026-10-28',
    note: 'Final verdict published',
    aiAnalysis:
      'This matches a fair-usage throttling policy. Review your plan terms and check whether a data add-on is available.',
    verdict:
      'Your package has a fair-usage threshold of 2 GB per day at full speed. We confirmed this with the operator and listed the two add-on packs that remove the limit. No fault was found on your line.',
    reviewer: { name: 'Nusrat Jahan', initials: 'NJ', role: 'Network Analyst', when: '30 Oct, 2:15 PM' },
    aiCorrection: 'AI analysis was correct.',
  },
  {
    id: 'DSB-2026-0066',
    title: 'Library e-book access expired early',
    category: 'Education',
    icon: 'cap',
    status: 'resolved',
    submitted: '2026-10-19',
    note: 'Final verdict published',
    aiAnalysis:
      'Licences for e-books often expire per loan period rather than per semester. Check the loan terms on the title page.',
    verdict:
      'The publisher shortened the licence for that title mid-semester. The library has restored your access until the end of term and flagged the title for renewal.',
    reviewer: { name: 'Tanvir Hasan', initials: 'TH', role: 'Support Specialist', when: '22 Oct, 10:30 AM' },
    aiCorrection: 'AI analysis was partially correct — the cause was a publisher change.',
  },
  {
    id: 'DSB-2026-0058',
    title: 'Duplicate charge on monthly subscription',
    category: 'Billing & Payments',
    icon: 'card',
    status: 'review',
    submitted: '2026-10-11',
    note: 'AI analysed · awaiting team',
    aiAnalysis:
      'Two charges on the same day often come from a retried payment. Compare the transaction IDs on your statement and request a reversal for the duplicate.',
  },
  {
    id: 'DSB-2026-0049',
    title: 'Email account locked after password reset',
    category: 'Account & Security',
    icon: 'lock',
    status: 'resolved',
    submitted: '2026-10-02',
    note: 'Final verdict published',
    aiAnalysis:
      'Multiple reset attempts can trigger a temporary security lock. Wait 24 hours or use account recovery from a trusted device.',
    verdict:
      'The lock was triggered by three reset attempts from different locations. We verified your identity with the provider and the lock was lifted. Sign in from your usual device and set up app-based two-step verification.',
    reviewer: { name: 'Tanvir Hasan', initials: 'TH', role: 'Support Specialist', when: '3 Oct, 4:10 PM' },
    aiCorrection: 'AI analysis was partially correct — recovery needed manual verification.',
  },
  {
    id: 'DSB-2026-0041',
    title: 'External monitor not detected via HDMI',
    category: 'Technical · Hardware',
    icon: 'cpu',
    status: 'resolved',
    submitted: '2026-09-21',
    note: 'Final verdict published',
    aiAnalysis:
      'Try a different HDMI cable and port, then update the graphics driver and use Win + P to force extended display.',
    verdict:
      'The HDMI port on your laptop was fine; the cable only supported older video modes. Replacing it with a High Speed cable fixed detection immediately.',
    reviewer: { name: 'Rafiq Ahmed', initials: 'RA', role: 'Hardware Support', when: '23 Sep, 1:00 PM' },
    aiCorrection: 'AI analysis was correct.',
  },
  {
    id: 'DSB-2026-0033',
    title: 'Scholarship portal login loops back to home',
    category: 'Education',
    icon: 'cap',
    status: 'resolved',
    submitted: '2026-09-12',
    note: 'Final verdict published',
    aiAnalysis:
      'A redirect loop usually comes from stale cookies. Clear site data for the portal and try again in a private window.',
    verdict:
      'The portal had a known session bug affecting Safari and Chrome on certain versions. The university IT team deployed a fix; please sign in again after clearing cookies once.',
    reviewer: { name: 'Nusrat Jahan', initials: 'NJ', role: 'Network Analyst', when: '14 Sep, 9:45 AM' },
    aiCorrection: 'AI analysis was partially correct — the root cause was on the portal side.',
  },
]

export const RECENT_UPDATES = [
  { id: 'u1', tone: 'blue', title: '#0142 moved to team review', body: 'Tanvir H. picked up your case', time: '12 min ago', unread: true },
  { id: 'u2', tone: 'green', title: 'Verdict published for #0128', body: 'Read the final decision', time: '5 days ago', unread: true },
  { id: 'u3', tone: 'red', title: "AI couldn't analyse #0094", body: 'Our team will review it manually', time: '4 weeks ago', unread: true },
]

export const STATUS_META = {
  pending: { label: 'Pending', group: 'pending' },
  review: { label: 'In Review', group: 'review' },
  ai_failed: { label: 'AI Failed', group: 'review' },
  resolved: { label: 'Resolved', group: 'resolved' },
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function formatDay(iso, withYear = false) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]}${withYear ? ` ${y}` : ''}`
}

export function shortId(id) {
  return `#${id}`
}
