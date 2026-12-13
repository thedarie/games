import { useEffect, useState } from 'react'

type Category = 'Everything' | 'Movies' | 'Animals' | 'Actions'
type Prompt = { word: string; category: Exclude<Category, 'Everything'> }
type GameMode = 'charades' | 'who'

const prompts: Prompt[] = [
  { word: 'Riding a roller coaster', category: 'Actions' }, { word: 'The Lion King', category: 'Movies' },
  { word: 'Penguin', category: 'Animals' }, { word: 'Brushing your teeth', category: 'Actions' },
  { word: 'Finding Nemo', category: 'Movies' }, { word: 'Kangaroo', category: 'Animals' },
  { word: 'Walking on the moon', category: 'Actions' }, { word: 'Spider-Man', category: 'Movies' },
  { word: 'Flamingo', category: 'Animals' }, { word: 'Making a pizza', category: 'Actions' },
  { word: 'Frozen', category: 'Movies' }, { word: 'Turtle', category: 'Animals' },
  { word: 'A very dramatic sneeze', category: 'Actions' }, { word: 'Jurassic Park', category: 'Movies' },
  { word: 'Octopus', category: 'Animals' }, { word: 'Trying to catch a fly', category: 'Actions' },
]
const categories: Category[] = ['Everything', 'Movies', 'Animals', 'Actions']
const duration = 60

function App() {
  const identities = ['Taylor Swift', 'Spider-Man', 'Albert Einstein', 'Beyoncé', 'Harry Potter', 'Cleopatra', 'The Rock', 'Sherlock Holmes', 'Serena Williams', 'Batman', 'Adele', 'William Shakespeare', 'Barbie', 'Cristiano Ronaldo', 'Mona Lisa', 'Darth Vader', 'Marie Curie', 'Pikachu', 'Oprah Winfrey', 'Superman', 'Elvis Presley', 'Wednesday Addams', 'Lionel Messi', 'Wonder Woman']
  const [mode, setMode] = useState<GameMode>('charades')
  const [category, setCategory] = useState<Category>('Everything')
  const [screen, setScreen] = useState<'home' | 'playing' | 'done'>('home')
  const [seconds, setSeconds] = useState(duration)
  const [score, setScore] = useState(0)
  const [deck, setDeck] = useState<Prompt[]>([])
  const [index, setIndex] = useState(0)
  const [seen, setSeen] = useState(0)
  const [showWord, setShowWord] = useState(false)
  const [whoPhase, setWhoPhase] = useState<'deal' | 'play' | 'done'>('deal')
  const [whoCards, setWhoCards] = useState<string[]>([])
  const [dealIndex, setDealIndex] = useState(0)
  const [whoTurn, setWhoTurn] = useState(0)
  const [solved, setSolved] = useState<number[]>([])
  const [lastSolver, setLastSolver] = useState<number | null>(null)
  const [showIdentity, setShowIdentity] = useState(false)

  useEffect(() => {
    if (screen !== 'playing' || mode !== 'charades') return
    if (seconds <= 0) { setScreen('done'); return }
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [screen, seconds, mode])

  const start = () => {
    const pool = prompts.filter((prompt) => category === 'Everything' || prompt.category === category)
    const shuffled = [...pool].sort(() => Math.random() - 0.5)
    setDeck(shuffled); setIndex(0); setSeen(0); setScore(0); setSeconds(duration); setShowWord(false); setScreen('playing')
  }
  const startWho = () => {
    const deck = [...identities].sort(() => Math.random() - 0.5).slice(0, 4)
    setWhoCards(deck); setDealIndex(0); setWhoTurn(0); setSolved([]); setLastSolver(null); setShowIdentity(false); setWhoPhase('deal'); setScreen('playing')
  }
  const markSolved = () => {
    const updated = [...solved, whoTurn]
    setSolved(updated); setLastSolver(whoTurn); setShowIdentity(false)
    if (updated.length === 4) { setWhoPhase('done'); return }
    const remaining = [0, 1, 2, 3].filter((player) => !updated.includes(player))
    const position = remaining.indexOf(whoTurn)
    setWhoTurn(remaining[(position + 1) % remaining.length])
  }
  const nextWhoTurn = () => {
    const remaining = [0, 1, 2, 3].filter((player) => !solved.includes(player))
    const position = remaining.indexOf(whoTurn)
    setWhoTurn(remaining[(position + 1) % remaining.length])
  }
  const next = (correct: boolean) => {
    if (correct) setScore((value) => value + 1)
    setSeen((value) => value + 1)
    setShowWord(false)
    if (index + 1 >= deck.length) { setScreen('done'); return }
    setIndex((value) => value + 1)
  }
  const reset = () => { setScreen('home'); setSeconds(duration) }
  const current = deck[index]
  const progress = (seconds / duration) * 100

  return <main className="shell">
    <header className="topbar"><a className="brand" href="#" onClick={(event) => { event.preventDefault(); reset() }}><span className="brand-mark">✳</span> good game</a><span className="edition">A LITTLE PARTY GAME</span></header>
    {screen === 'home' && <section className="landing">
      <div className="eyebrow"><span className="dot" /> READY WHEN YOU ARE</div>
      <h1>Make a scene.<br /><em>Make a memory.</em></h1>
      <p className="intro">A pocket-sized party game. Pick a game, pass the phone, and let the fun begin.</p>
      <div className="mode-picker"><button className={'mode-card ' + (mode === 'charades' ? 'mode-active' : '')} onClick={() => setMode('charades')}><span>🎭</span><strong>Charades</strong><small>Act it out</small></button><button className={'mode-card ' + (mode === 'who' ? 'mode-active' : '')} onClick={() => setMode('who')}><span>🕵️</span><strong>Who am I?</strong><small>Guess your identity</small></button></div>
      {mode === 'charades' && <div className="setup-card">
        <div className="card-heading"><div><span className="step">01 / SET UP</span><h2>Pick your prompt mix</h2></div><span className="emoji">🎭</span></div>
        <div className="chips">{categories.map((item) => <button key={item} className={`chip ${category === item ? 'selected' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <div className="rule"><span>⏱</span><span>One minute on the clock</span><span className="rule-value">60 sec</span></div>
        <button className="primary" onClick={start}>Start the game <span>↗</span></button>
        <div className="players">✦ &nbsp;Best with 3 or more players</div>
      </div>}
      {mode === 'who' && <div className="setup-card"><div className="card-heading"><div><span className="step">FOUR PLAYERS</span><h2>Who’s the mystery?</h2></div><span className="emoji">🕵️</span></div><p className="setup-copy">Each player gets a famous identity. Everyone else sees it, then help answer questions with yes or no. Guess yours before the others do!</p><div className="rule"><span>🥤</span><span>Last correct guesser takes a sip</span><span className="rule-value">Your call</span></div><button className="primary" onClick={startWho}>Deal the identities <span>↗</span></button><div className="players">✦ &nbsp;Non-alcoholic drinks work too</div></div>}
      <div className="how"><span className="step">HOW TO PLAY</span><span>Act it out · Guess it · Pass it on</span></div>
    </section>}
    {screen === 'playing' && mode === 'charades' && current && <section className="game-screen">
      <div className="game-meta"><button className="back" onClick={reset}>← <span>Leave round</span></button><span className="round-label">CHARADES · {category.toUpperCase()}</span></div>
      <div className="timer-card"><div className="timer-row"><span className="step">TIME LEFT</span><span className={`time ${seconds <= 10 ? 'urgent' : ''}`}>{String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}</span></div><div className="track"><div className="track-fill" style={{ width: `${progress}%` }} /></div></div>
      <div className="prompt-card"><span className="step">YOUR PROMPT · {index + 1} OF {deck.length}</span><div className="prompt-emoji">{showWord ? '🤫' : '🙈'}</div><h2>{showWord ? current.word : 'Ready to act?'}</h2><p>{showWord ? 'Keep the phone facing you. No talking!' : 'Take a peek, then act it out for your team.'}</p><button className="reveal" onClick={() => setShowWord((value) => !value)}>{showWord ? 'Hide prompt' : 'Reveal my prompt'} <span>{showWord ? '◉' : '◉'}</span></button></div>
      <div className="answer-actions"><button className="skip" onClick={() => next(false)}>Skip <span>↗</span></button><button className="correct" onClick={() => next(true)}>Got it! <span>✓</span></button></div>
      <div className="score-line"><span>TEAM SCORE</span><strong>{score}</strong><span className="score-note">{seen} {seen === 1 ? 'prompt' : 'prompts'} played</span></div>
    </section>}
    {screen === 'playing' && mode === 'who' && <section className="game-screen">
      <div className="game-meta"><button className="back" onClick={reset}>← <span>Leave game</span></button><span className="round-label">WHO AM I? · 4 PLAYERS</span></div>
      {whoPhase === 'deal' && <div className="prompt-card who-card"><span className="step">DEAL · PLAYER {dealIndex + 1} OF 4</span><div className="prompt-emoji">{showIdentity ? '🤫' : '📱'}</div><h2>{showIdentity ? whoCards[dealIndex] : 'Pass to Player ' + (dealIndex + 1)}</h2><p>{showIdentity ? 'Everyone except Player ' + (dealIndex + 1) + ': remember this identity. Keep it hidden from them.' : 'Reveal this identity to everyone except the player named here.'}</p>{!showIdentity ? <button className="reveal" onClick={() => setShowIdentity(true)}>Reveal for the group</button> : <button className="reveal" onClick={() => { setShowIdentity(false); if (dealIndex === 3) setWhoPhase('play'); else setDealIndex((value) => value + 1) }}>{dealIndex === 3 ? 'Start asking' : 'Hide and pass phone'} <span>↗</span></button>}</div>}
      {whoPhase === 'play' && <><div className="timer-card"><div className="timer-row"><span className="step">IDENTITIES GUESSED</span><span className="time">{solved.length} / 4</span></div><div className="track"><div className="track-fill" style={{ width: (solved.length * 25) + '%' }} /></div></div><div className="prompt-card who-card"><span className="step">PLAYER {whoTurn + 1} · YOUR TURN</span><div className="prompt-emoji">❔</div><h2>Ask away.</h2><p>Ask the other three players yes or no questions. When ready, make a guess, then check your identity privately.</p><button className="reveal" onClick={() => setShowIdentity(!showIdentity)}>{showIdentity ? 'Hide identity' : 'Check my identity'}</button>{showIdentity && <div className="identity-check"><strong>{whoCards[whoTurn]}</strong><small>Keep this hidden from the other players.</small></div>}</div><div className="answer-actions"><button className="skip" onClick={nextWhoTurn}>Pass turn <span>↻</span></button><button className="correct" onClick={markSolved}>I guessed it! <span>✓</span></button></div><div className="score-line"><span>GUESSED</span><strong>{solved.map((player) => 'P' + (player + 1)).join(' · ') || '—'}</strong><span className="score-note">Pass the phone each turn</span></div></>}
      {whoPhase === 'done' && <div className="prompt-card who-card"><span className="step">EVERYONE GOT IT</span><div className="prompt-emoji">🥂</div><h2>Last to guess: Player {(lastSolver ?? 0) + 1}</h2><p>They got there in the end! Take a sip, or choose a non-alcoholic drink.</p><button className="primary" onClick={startWho}>Play again <span>↗</span></button><button className="text-button" onClick={reset}>Back to games</button></div>}
    </section>}
    {screen === 'done' && <section className="landing done-screen"><div className="eyebrow"><span className="dot" /> THAT'S A WRAP</div><h1>Look at you,<br /><em>show-offs.</em></h1><div className="result-card"><span className="step">YOUR TEAM SCORE</span><div className="result-score">{score}<small>points</small></div><p>You got {score} {score === 1 ? 'prompt' : 'prompts'} right. The best part was probably the acting.</p><button className="primary" onClick={start}>Play another round <span>↗</span></button><button className="text-button" onClick={reset}>Back to setup</button></div></section>}
    <footer><span>GOOD GAMES, GOOD PEOPLE.</span><span>MADE FOR THE MOMENT <b>✳</b></span></footer>
  </main>
}

export default App
