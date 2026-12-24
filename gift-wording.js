// Adapt prior template wording while keeping personal messages intact.
function giftWording(card){
 const defaults=[
  'One dinner together. You pick the place!',
  '送你一顿晚餐，地点你来选！',
  '送你一顿晚餐，地点你来选。',
  'I hope you find time for slow mornings, warm hands and a little magic. A mystery gift is waiting for you.',
  '愿你有悠闲的清晨、温暖的双手和一点点魔法。一份神秘礼物正等着你。',
  '有一份特别的礼物，悄悄为你准备好了。愿你拆开它的那一刻，笑得比我想象中还要开心。'
 ]
 const wishes=[
  '新的一年，愿我们继续陪在彼此身边，一起成长，一起生活，把梦想一点点变成日常。',
  'Shall we make a little more time for us next year?',
  '明年，我们多留一点时间给彼此，好吗？',
  '新的一年，愿我们一起成长，一起生活，把平凡的日子过成喜欢的样子。'
 ]
 const gift='有一份神秘礼物，正在等你。'
 const wish='新的一年，愿我们继续陪在彼此身边，一起成长，一起生活，一起度过更多平凡却充满意义的春节时光。'
 const choose=(value,legacy,fallback)=>typeof value!=='string'||!value.trim()||legacy.includes(value.trim())?fallback:value
 return {secret:choose(card?.secret,defaults,gift),question:choose(card?.question,wishes,wish),wish}
}
