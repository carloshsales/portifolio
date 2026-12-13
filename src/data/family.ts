import { family as familyContent, familyMembers as membersContent } from '../content/family'
import type { Family, FamilyLink, FamilyMember } from '../types'

const WEB_URL_PATTERN = /^https?:\/\/\S/i

function normalizeText(value: string): string | undefined {
  const text = value.trim()

  return text === '' ? undefined : text
}

function normalizeLink(link: FamilyLink | undefined): FamilyLink | undefined {
  if (link === undefined) {
    return undefined
  }

  const label = normalizeText(link.label)
  const url = normalizeText(link.url)

  if (label === undefined || url === undefined || !WEB_URL_PATTERN.test(url)) {
    return undefined
  }

  return { label, url }
}

function normalizeMember(member: FamilyMember): FamilyMember | undefined {
  const name = normalizeText(member.name)
  const relationship = normalizeText(member.relationship)
  const description = normalizeText(member.description)
  const imageUrl = normalizeText(member.imageUrl)

  if (
    name === undefined ||
    relationship === undefined ||
    description === undefined ||
    imageUrl === undefined
  ) {
    return undefined
  }

  const nickname = member.nickname === undefined ? undefined : normalizeText(member.nickname)
  const link = normalizeLink(member.link)

  return {
    name,
    relationship,
    description,
    ...(nickname === undefined ? {} : { nickname }),
    ...(link === undefined ? {} : { link }),
    imageUrl,
  }
}

// Ponto de importação estável para a secção "Família".
// Remove membros sem nome, parentesco, descrição ou imagem, e apara os
// textos. O apelido é opcional.
export const family: Family = {
  title: familyContent.title.trim(),
  subtitle: familyContent.subtitle.trim(),
  description: familyContent.description.trim(),
}

export const familyMembers: FamilyMember[] = membersContent
  .map(normalizeMember)
  .filter((member): member is FamilyMember => member !== undefined)
