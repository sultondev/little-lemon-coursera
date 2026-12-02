export type NavItem = {
  label: string
  to: string
}

export const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/#about' },
  { label: 'Menu', to: '/#menu' },
  { label: 'Reservations', to: '/booking' },
  { label: 'Order Online', to: '/order' },
]

export const loginItem: NavItem = { label: 'Login', to: '/login' }

export const contact = {
  street: '4521 N Lincoln Ave',
  cityLine: 'Chicago, IL 60625',
  phone: '(312) 555-0142',
  phoneHref: 'tel:+13125550142',
  email: 'hello@littlelemon.com',
  hoursShort: '11:00 – 22:00',
  hoursWeek: 'Mon–Thu 11–22 · Fri–Sat 11–23 · Sun 11–21',
}

export const socials = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Facebook', href: 'https://facebook.com' },
  { label: 'TikTok', href: 'https://tiktok.com' },
]
