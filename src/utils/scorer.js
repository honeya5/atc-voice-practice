const numberWords = {
  '0': 'zero', '1': 'one', '2': 'two', '3': 'three', '4': 'four',
  '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine',
  '10': 'ten', '11': 'eleven', '12': 'twelve', '13': 'thirteen',
  '14': 'fourteen', '15': 'fifteen', '16': 'sixteen', '17': 'seventeen',
  '18': 'eighteen', '19': 'nineteen', '20': 'twenty', '27': 'two seven',
  '36': 'three six', '090': 'zero nine zero', '270': 'two seven zero',
  '350': 'three five zero', '7700': 'seven seven zero zero',
  '124.4': 'one two four decimal four', '124': 'one two four'
}

export function normalizeText(text) {
  let normalized = text.toLowerCase().trim()

  // replace digit sequences with word equivalents
  normalized = normalized.replace(/\b(\d+\.?\d*)\b/g, (match) => {
    return numberWords[match] || match.split('').map(d => numberWords[d] || d).join(' ')
  })

  // clean up extra spaces
  normalized = normalized.replace(/\s+/g, ' ').trim()
  return normalized
}

export function scoreReadback(userText, scenario) {
  const normalized = normalizeText(userText)
  let totalScore = 0
  const feedback = []
  const errors = []

  scenario.key_elements.forEach(element => {
    const elementText = element.text.toLowerCase()
    const similarity = fuzzyMatch(normalized, elementText)

    if (similarity >= 0.85) {
      totalScore += element.weight
      feedback.push({ element: element.id, status: 'correct', text: element.text })
    } else if (similarity >= 0.6) {
      totalScore += Math.round(element.weight * 0.5)
      feedback.push({ element: element.id, status: 'partial', text: element.text })
      errors.push(element.error_type)
    } else {
      feedback.push({ element: element.id, status: 'missing', text: element.text })
      errors.push(element.error_type)
    }
  })

  return {
    score: Math.min(totalScore, 100),
    feedback,
    errors,
    passed: totalScore >= 70
  }
}

function fuzzyMatch(userText, target) {
  if (userText.includes(target)) return 1.0

  const userWords = userText.split(' ')
  const targetWords = target.split(' ')
  let matched = 0

  targetWords.forEach(word => {
    if (userWords.some(uw => levenshtein(uw, word) <= 1)) matched++
  })

  return matched / targetWords.length
}

function levenshtein(a, b) {
  const matrix = Array.from({ length: b.length + 1 }, (_, i) =>
    Array.from({ length: a.length + 1 }, (_, j) =>
      i === 0 ? j : j === 0 ? i : 0
    )
  )
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      matrix[i][j] = b[i - 1] === a[j - 1]
        ? matrix[i - 1][j - 1]
        : 1 + Math.min(matrix[i - 1][j - 1], matrix[i - 1][j], matrix[i][j - 1])
    }
  }
  return matrix[b.length][a.length]
}