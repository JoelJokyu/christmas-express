const stops = [
  ['Christmas Eve',
    'May somebody save you the best bit of dessert, even if you said you were too full.',
    'May there be a moment tonight when you look around and think, “I wish I could keep this.”',
    'I hope you get the good seat, the warm blanket and a whole evening with nowhere else to be.',
    'May a familiar song bring back a Christmas you thought you’d forgotten.',
    'I hope a voice you’ve missed is on the other end of the phone this Christmas.'],
  ['Little joys',
    'Here’s to the kind of laughter that makes you start all over again just by looking at each other.',
    'May you always have someone who knows your usual order and asks how you really are.',
    'May your camera roll fill up with blurry photos of very happy people.',
    'I hope you find a little time for that thing you love doing, just because you love doing it.',
    'May the people you miss turn into people you see more often.'],
  ['The year ahead',
    'I hope next year brings a day so good you’ll remember exactly what the weather was like.',
    'May something you’ve been quietly working towards finally fall into place.',
    'Here’s to a year with more “I’m glad we did that” and fewer “we really should.”',
    'May a small, brave yes take you somewhere wonderful.',
    'I hope the coming year is kind to you, especially on the days when you need it most.']
]
const endings = [
  'I’m glad you’re part of my life. Here’s to more time together in the new year.',
  'Of all the things I’m grateful for this Christmas, having you in my life is one of them.',
  'Sending a little Christmas warmth your way. I hope we make some lovely memories together next year.'
]
const byId = id => document.getElementById(id)
const form = byId('boarding'), ride = byId('ride'), stars = byId('stars')
const finish = byId('finish'), again = byId('again'), passenger = byId('passenger')
const previous = new Map()
function pick(key, choices){
  const pool = choices.filter(item=>item!==previous.get(key))
  const chosen = pool[Math.floor(Math.random()*pool.length)]
  previous.set(key,chosen)
  return chosen
}
function show(stop,title,wish){
  byId('stop').textContent = stop
  byId('title').textContent = title
  byId('wish').textContent = wish
  const words = byId('words')
  words.classList.remove('reveal')
  void words.offsetWidth
  words.classList.add('reveal')
  byId('title').focus({preventScroll:true})
}
let nameSuffix, count
form.onsubmit = event=>{
  event.preventDefault()
  passenger.blur()
  nameSuffix = passenger.value.trim() ? ', '+passenger.value.trim() : ''
  form.hidden = true
  ride.hidden = stars.hidden = false
  again.hidden = finish.hidden = true
  byId('signature').hidden = true
  count = 0
  stars.replaceChildren()
  stops.forEach(([heading,...options],i)=>{
    const star = document.createElement('button')
    star.type = 'button'
    star.setAttribute('aria-label','Open star '+(i+1))
    star.onclick = ()=>{
      star.disabled = true
      count++
      show('Stop '+count+' of 3', heading, pick(heading,options))
      if(count===3){
        stars.hidden = true
        finish.hidden = false
      }
    }
    stars.append(star)
  })
  show('Night train','Welcome aboard'+nameSuffix+'!', 'Pick a star to uncover your first wish.')
}
finish.onclick = ()=>{
  finish.hidden = true
  again.hidden = false
  byId('signature').hidden = false
  show('Home','Merry Christmas'+nameSuffix+'!',pick('home',endings))
}
again.onclick = ()=>{
  ride.hidden = true
  form.hidden = false
  form.querySelector('button').focus({preventScroll:true})
}
const snow = byId('snow'), pause = byId('pause')
for(let i=0;i<80;i++){
  const flake = document.createElement('i')
  const size=1+Math.random()*3
  flake.style.cssText='left:'+Math.random()*100+'%;width:'+size+'px;height:'+size+'px;opacity:'+size/6+';animation-duration:'+(31-size*5)+'s;animation-delay:-'+Math.random()*30+'s'
  snow.append(flake)
}
pause.hidden = false
pause.onclick = ()=>{
  const stopped = snow.classList.toggle('still')
  pause.textContent = stopped?'▷':'Ⅱ'
  pause.setAttribute('aria-label', stopped?'Resume snow':'Pause snow')
}
