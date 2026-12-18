/** Mock user directory. Emails are masked — admins never see full addresses here. */
const daysAgo = (d) => new Date(Date.now() - d * 86_400_000).toISOString()
const minutesAgo = (m) => new Date(Date.now() - m * 60_000).toISOString()

export const users = [
  { id: 'u-ayesha', name: 'Ayesha Rahman', email: 'a•••@gmail.com', type: 'registered', joined: daysAgo(210), lastActive: minutesAgo(12), totalSubmissions: 12 },
  { id: 'u-rafi', name: 'Rafi Karim', email: 'r•••@outlook.com', type: 'registered', joined: daysAgo(96), lastActive: minutesAgo(38), totalSubmissions: 3 },
  { id: 'u-nusrat', name: 'Nusrat Jahan', email: 'n•••@du.ac.bd', type: 'guest', joined: daysAgo(1), lastActive: minutesAgo(64), totalSubmissions: 1 },
  { id: 'u-imran', name: 'Imran Hossain', email: 'i•••@yahoo.com', type: 'registered', joined: daysAgo(340), lastActive: minutesAgo(130), totalSubmissions: 5 },
  { id: 'u-tahsin', name: 'Tahsin Ahmed', email: 't•••@gmail.com', type: 'registered', joined: daysAgo(44), lastActive: minutesAgo(190), totalSubmissions: 2 },
  { id: 'u-mitu', name: 'Mitu Sarker', email: 'm•••@gmail.com', type: 'registered', joined: daysAgo(150), lastActive: minutesAgo(240), totalSubmissions: 4 },
  { id: 'u-arif', name: 'Arif Mahmud', email: 'a•••@gmail.com', type: 'registered', joined: daysAgo(400), lastActive: minutesAgo(300), totalSubmissions: 7 },
  { id: 'u-sadia', name: 'Sadia Islam', email: 's•••@gmail.com', type: 'registered', joined: daysAgo(20), lastActive: minutesAgo(420), totalSubmissions: 2 },
  { id: 'u-kamal', name: 'Kamal Uddin', email: 'k•••@gmail.com', type: 'guest', joined: daysAgo(0.4), lastActive: minutesAgo(540), totalSubmissions: 1 },
  { id: 'u-farhana', name: 'Farhana Akter', email: 'f•••@gmail.com', type: 'registered', joined: daysAgo(75), lastActive: minutesAgo(700), totalSubmissions: 3 },
  { id: 'u-shafin', name: 'Shafin Chowdhury', email: 's•••@gmail.com', type: 'guest', joined: daysAgo(1.2), lastActive: minutesAgo(26 * 60), totalSubmissions: 2 },
  { id: 'u-nabila', name: 'Nabila Haque', email: 'n•••@gmail.com', type: 'registered', joined: daysAgo(260), lastActive: minutesAgo(25 * 60), totalSubmissions: 6 },
  { id: 'u-mehedi', name: 'Mehedi Hasan', email: 'm•••@gmail.com', type: 'guest', joined: daysAgo(2.2), lastActive: minutesAgo(46 * 60), totalSubmissions: 1 },
  { id: 'u-tania', name: 'Tania Sultana', email: 't•••@yahoo.com', type: 'registered', joined: daysAgo(180), lastActive: daysAgo(6), totalSubmissions: 9 },
  { id: 'u-rakib', name: 'Rakib Hasan', email: 'r•••@gmail.com', type: 'registered', joined: daysAgo(31), lastActive: daysAgo(12), totalSubmissions: 2 },
]
