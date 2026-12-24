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

// A Christmas preview can carry personal names in the fragment, like a letter link.
function christmasCard(names=''){
 const [host,recipient]=names.split('~').map(x=>x.trim().slice(0,45))
 return {christmas:true,guest:'贝贝',nickname:'贝贝球',host:host||'Z',greeting:'致可爱的',
 note:'虽然有一点迟，但是祝你平安夜和圣诞节快乐！愿这一年有更多值得珍藏的小美好。',
 question:`希望2027年，我们都能平安健康。
愿你在新的一年里，吃到喜欢的美食，睡够喜欢的懒觉，做自己喜欢的事情，少一点烦恼，多一点顺心。
有机会的话，也希望我们能了解彼此，继续成长，成为理想的自己。
提前祝你新年快乐${recipient?"，"+recipient:""}！`}
}

function storyStars(stars){
 if(!Array.isArray(stars)||stars[0]!=='喜欢你故事没讲完就先笑了。')return stars
 return ['喜欢你滔滔不绝的讲你身边的故事。',...stars.slice(1)]
}
