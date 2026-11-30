// Validation d'email partagée (formulaire de contact) et prestataires cités dans la page Confidentialité.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(email: string | null | undefined): boolean {
  return !!email && EMAIL_RE.test(email.trim())
}

export const PROCESSORS = {
  resend: "Resend (Resend Inc., États-Unis) achemine les messages du formulaire de contact. Le transfert vers les États-Unis est encadré par le Data Privacy Framework UE–États-Unis.",
  vercel: "Vercel (Vercel Inc., États-Unis) héberge le site et fournit la mesure d'audience Vercel Analytics, sans cookie.",
}
