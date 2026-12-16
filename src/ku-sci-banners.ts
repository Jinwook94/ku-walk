// Four continuous print sections per cloth. The renderer and worker must
// agree on this order, independently of the number of shop signs.
export const prints = ['notice','ideas','prize','eastContact','civil','tech','startup','summit',
  'slopeTop','slopeMiddle','slopeContact','pennant'] as const
export type Print = typeof prints[number]
export const sections = 4
