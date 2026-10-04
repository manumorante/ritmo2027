export type FAQItem = {
  q: string
  a: string
}

export type FAQSection = {
  items: Record<string, FAQItem>
}

export type FAQData = {
  faqs: {
    sections: Record<string, FAQSection>
  }
}

export type FAQByIdResult = {
  section: string
  question: string
  answer: string
}

export function getFAQById(data: FAQData, id: string): FAQByIdResult | null {
  const sections = data.faqs.sections

  for (const sectionKey in sections) {
    const section = sections[sectionKey]
    const items = section.items

    if (items[id]) {
      return {
        section: sectionKey,
        question: items[id].q,
        answer: items[id].a,
      }
    }
  }

  return null
}
