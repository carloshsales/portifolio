import type { ComponentType } from 'react'
import { profile } from '../../data/profile'
import { EmptyState } from '../../components/EmptyState'
import { Section } from '../../components/Section'
import { EmailIcon, GithubIcon, LinkedinIcon } from '../../components/icons'
import type { SocialIcon } from '../../types'
import styles from './Contact.module.css'

const ICONS: Record<SocialIcon, ComponentType<{ className?: string }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: EmailIcon,
}

const MAILTO_PATTERN = /^mailto:/i

export function Contact() {
  return (
    <Section id="contato" title="Contato" headingLevel={1}>
      <p className={styles.intro}>Fale comigo por um destes canais.</p>

      {profile.social.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className={styles.list} role="list">
          {profile.social.map((link) => {
            const LinkIcon = ICONS[link.icon]
            const opensInNewWindow = !MAILTO_PATTERN.test(link.url)

            return (
              <li key={`${link.label}|${link.url}`} className={styles.item}>
                <a
                  href={link.url}
                  className={styles.link}
                  target={opensInNewWindow ? '_blank' : undefined}
                  rel={opensInNewWindow ? 'noreferrer noopener' : undefined}
                >
                  <LinkIcon className={styles.icon} />
                  <span className={styles.label}>{link.label}</span>
                  <span className={styles.arrow} aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </Section>
  )
}
