export const presets = {
  day:{ label: '낮', direction: [-.67,.69,-.25], light: '#fff0cf', fog: '#c3d1d3', zenith: '#6095c5', day: 1, power: 2.5, ambient: 1.42 },
  sunset:{ label: '노을', direction: [-.77,.26,-.58], light: '#ffb879', fog: '#c5bfbb', zenith: '#496da0', day: .73, power: 2.8, ambient: 1.22 },
  night:{ label: '밤', direction: [-.51,.71,-.37], light: '#6379b3', fog: '#263148', zenith: '#0c1630', day: .09, power: .42, ambient: .52 },
} as const
