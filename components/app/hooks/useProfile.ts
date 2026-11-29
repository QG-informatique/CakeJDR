'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'

export type Profile = {
  pseudo: string
  color: string
  /** Faux pour un visiteur sans compte. */
  signedIn: boolean
  /** Identifiant du compte, absent pour un visiteur. */
  id?: string
  /** Faux tant que le joueur n'a pas validé son pseudo, à sa première visite. */
  pseudoChosen?: boolean
  /** Vrai pour le compte admin : sert seulement à afficher le lien vers /admin. */
  isAdmin?: boolean
}

type ApiUser = {
  id: string
  pseudo: string
  color: string
  isAdmin: boolean
  pseudoChosen: boolean
}

/** Profil affiché à qui n'a pas de compte. */
const VISITOR: Profile = {
  pseudo: 'Visiteur',
  color: '#9ca3af',
  signedIn: false,
}

/**
 * Profil du joueur courant.
 *
 * Auparavant lu dans `localStorage`, ce qui permettait à n'importe qui de se
 * renommer ou de se déclarer MJ en éditant son navigateur. La source est
 * désormais la session de connexion, complétée par les préférences stockées
 * en base.
 */
export default function useProfile(): Profile | null {
  const { status } = useSession()
  const isLoaded = status !== 'loading'
  const isSignedIn = status === 'authenticated'
  const [account, setAccount] = useState<ApiUser | null>(null)
  const [checked, setChecked] = useState(false)
  // Relu après une modification du compte (pseudo, couleur), signalée par
  // l'événement `jdr_profile_change`.
  const [version, setVersion] = useState(0)

  useEffect(() => {
    const bump = () => setVersion((v) => v + 1)
    window.addEventListener('jdr_profile_change', bump)
    return () => window.removeEventListener('jdr_profile_change', bump)
  }, [])

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return
    let cancelled = false
    fetch('/api/me', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled) setAccount((d?.user as ApiUser) ?? null)
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setChecked(true)
      })
    return () => {
      cancelled = true
    }
  }, [isLoaded, isSignedIn, version])

  if (!isLoaded) return null
  if (!isSignedIn) return VISITOR
  if (!checked) return null
  if (!account) return VISITOR

  return {
    id: account.id,
    pseudo: account.pseudo,
    color: account.color,
    signedIn: true,
    pseudoChosen: account.pseudoChosen,
    isAdmin: account.isAdmin,
  }
}
