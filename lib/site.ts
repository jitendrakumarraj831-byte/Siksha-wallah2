/**
 * Single source of truth for site-wide identity, URLs and contact details.
 *
 * The canonical host MUST match the host the site is actually served on,
 * otherwise every canonical tag points off-site and Google refuses to index
 * the pages ("Discovered - currently not indexed").
 */
export const SITE_URL = 'https://www.sikshawallahfbg.in';

export const SITE_NAME = 'Siksha Wallah';

export const SITE_DESCRIPTION =
  'Siksha Wallah is an education consultancy helping students with admission guidance and college selection for B.Ed, D.El.Ed, Nursing, Pharmacy, Paramedical, Management, Law and other professional courses.';

export const CONTACT = {
  phones: ['+918651070831', '+918541849118'],
  email: 'info@sikshawallahfbg.in',
  hours: [
    { days: 'Mon - Fri', time: '9AM - 6PM' },
    { days: 'Sat - Sun', time: '10AM - 4PM' },
  ],
};

export const DEVELOPER = {
  name: 'Jitendra Kumar',
  phones: ['+918651070831', '+918541849118'],
};

/** Formats +918651070831 as +91 86510 70831 for display. */
export function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return phone;
}

/** Builds an absolute URL for a site-relative path. */
export function absoluteUrl(path = '/'): string {
  return new URL(path, SITE_URL).toString();
}
