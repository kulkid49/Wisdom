import { useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { allCategories, categoryContent, categoryMeta, contentPool } from './content'
import './App.css'

const tileConfig = [
  { key: 'quotes', title: 'Quotes', description: 'Short standalone lines of wisdom' },
  { key: 'facts', title: 'Facts', description: 'Historical and contextual reflections' },
  { key: 'stories', title: 'Stories', description: 'Condensed narratives and parables' },
  { key: 'advice', title: 'Life Advice', description: 'Practical guidance you can carry today' },
  { key: 'surprise', title: 'Surprise Me', description: 'A random pick from any category' },
]

const traditionLabel = {
  bible: 'Bible',
  quran: 'Quran',
  gita: 'Bhagavad Gita',
}

const recentKey = (categoryKey) => `wisdom-recent-${categoryKey}`

const readRecentIds = (categoryKey) => {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const raw = window.sessionStorage.getItem(recentKey(categoryKey))
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

const writeRecentIds = (categoryKey, ids) => {
  if (typeof window === 'undefined') {
    return
  }

  window.sessionStorage.setItem(recentKey(categoryKey), JSON.stringify(ids))
}

const getPoolForCategory = (categoryKey) =>
  categoryKey === 'surprise' ? contentPool : (categoryContent[categoryKey] ?? [])

const pickRandomContent = (categoryKey) => {
  const pool = getPoolForCategory(categoryKey)
  if (!pool.length) {
    return null
  }

  const recentIds = readRecentIds(categoryKey)
  const recentWindow = Math.min(6, Math.max(1, Math.floor(pool.length / 3)))
  const freshOptions = pool.filter((item) => !recentIds.includes(item.id))
  const candidatePool = freshOptions.length
    ? freshOptions
    : pool.filter((item) => item.id !== recentIds.at(-1)).length
      ? pool.filter((item) => item.id !== recentIds.at(-1))
      : pool
  const nextItem = candidatePool[Math.floor(Math.random() * candidatePool.length)]
  const nextRecentIds = [...recentIds.filter((id) => id !== nextItem.id), nextItem.id].slice(-recentWindow)

  writeRecentIds(categoryKey, nextRecentIds)
  return nextItem
}

function QuotesIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8.6 6.4c-2.7 1.1-4.3 3.3-4.8 6.7 0 2.9 1.6 4.6 4 4.6 1.9 0 3.4-1.4 3.4-3.3 0-1.7-1.1-3-2.8-3.2.2-1.3.9-2.6 2.3-4.1L8.6 6.4Zm9 0c-2.7 1.1-4.3 3.3-4.8 6.7 0 2.9 1.6 4.6 4 4.6 1.9 0 3.4-1.4 3.4-3.3 0-1.7-1.1-3-2.8-3.2.2-1.3.9-2.6 2.3-4.1l-2.1-.7Z" />
    </svg>
  )
}

function FactsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5a8.9 8.9 0 0 0-6.4 15.1A3.5 3.5 0 0 1 6.8 20h10.4a3.5 3.5 0 0 1 1.2-2.4A8.9 8.9 0 0 0 12 2.5Zm0 3a5.9 5.9 0 0 1 3.8 10.5 5.8 5.8 0 0 0-1.8 2H10a5.8 5.8 0 0 0-1.8-2A5.9 5.9 0 0 1 12 5.5Zm-3 15.5h6v1.4a1.1 1.1 0 0 1-1.1 1.1h-3.8A1.1 1.1 0 0 1 9 22.4V21Z" />
    </svg>
  )
}

function StoriesIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.5 4.5A2.5 2.5 0 0 0 3 7v10.5A2.5 2.5 0 0 0 5.5 20H20V6.5A2.5 2.5 0 0 0 17.5 4H5.5v.5Zm0 2H17.5a.5.5 0 0 1 .5.5v10.5H5.5a.5.5 0 0 1-.5-.5V7a.5.5 0 0 1 .5-.5Zm2 2.5h8v1.8h-8V9Zm0 3.4h8.8v1.8H7.5v-1.8Zm0 3.4h5.9v1.8H7.5v-1.8Z" />
    </svg>
  )
}

function AdviceIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5a6.2 6.2 0 0 0-6.2 6.2c0 2.6 1.3 4.2 2.6 5.7 1 1.1 1.7 2.1 1.9 3.4h3.4c.2-1.3.9-2.3 1.9-3.4 1.3-1.5 2.6-3.1 2.6-5.7A6.2 6.2 0 0 0 12 2.5Zm-.9 15.9h1.8v2.1h-1.8v-2.1Zm-1.6 3h5v.7a1.4 1.4 0 0 1-1.4 1.4h-2.2a1.4 1.4 0 0 1-1.4-1.4v-.7Z" />
    </svg>
  )
}

function SurpriseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M11.2 2.8c.4-.4 1.1-.4 1.6 0l1.3 1.3c.3.3.8.4 1.2.3l1.8-.5c.6-.2 1.2.2 1.4.8l.5 1.8c.1.4.4.8.7 1l1.6 1c.5.3.7 1 .4 1.5l-.9 1.7c-.2.4-.2.8 0 1.2l.9 1.7c.3.5.1 1.2-.4 1.5l-1.6 1c-.4.2-.6.6-.7 1l-.5 1.8c-.2.6-.8 1-1.4.8l-1.8-.5c-.4-.1-.9 0-1.2.3l-1.3 1.3c-.4.4-1.1.4-1.6 0L9.9 20c-.3-.3-.8-.4-1.2-.3l-1.8.5c-.6.2-1.2-.2-1.4-.8L5 17.6c-.1-.4-.4-.8-.7-1l-1.6-1c-.5-.3-.7-1-.4-1.5l.9-1.7c.2-.4.2-.8 0-1.2l-.9-1.7c-.3-.5-.1-1.2.4-1.5l1.6-1c.4-.2.6-.6.7-1l.5-1.8c.2-.6.8-1 1.4-.8l1.8.5c.4.1.9 0 1.2-.3l1.3-1.3ZM12 8.1a3.9 3.9 0 1 0 0 7.8 3.9 3.9 0 0 0 0-7.8Z" />
    </svg>
  )
}

const iconMap = {
  quotes: QuotesIcon,
  facts: FactsIcon,
  stories: StoriesIcon,
  advice: AdviceIcon,
  surprise: SurpriseIcon,
}

function LandingPage() {
  const navigate = useNavigate()

  return (
    <main className="page-shell landing-shell">
      <div className="ambient-grid" aria-hidden="true">
        <span className="glow glow-a"></span>
        <span className="glow glow-b"></span>
        <span className="glow glow-c"></span>
        <span className="dust dust-a"></span>
        <span className="dust dust-b"></span>
        <span className="dust dust-c"></span>
      </div>

      <section className="hero-panel">
        <p className="hero-kicker">Wisdom</p>
        <h1>Timeless Truths. Everyday Guidance.</h1>
        <p className="hero-copy">
          Discover inspiring quotes, meaningful stories, timeless facts, and practical life lessons inspired by the Bhagavad Gita, the Bible, and the Quran.
        </p>
      </section>

      <section className="tile-grid" aria-label="Wisdom categories">
        {tileConfig.map((tile, index) => {
          const Icon = iconMap[tile.key]
          const meta = tile.key === 'surprise' ? null : categoryMeta[tile.key]

          return (
            <button
              key={tile.key}
              type="button"
              className="wisdom-tile"
              style={{ animationDelay: `${index * 72}ms` }}
              onClick={() => navigate(`/${tile.key}`)}
            >
              <span className={`tile-icon ${meta ? `accent-${meta.accent}` : 'accent-light'}`}>
                <Icon />
              </span>
              <span className="tile-title">{tile.title}</span>
              <span className="tile-copy">{tile.description}</span>
            </button>
          )
        })}
      </section>
    </main>
  )
}

function ContentPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { categoryKey } = useParams()
  const touchStartX = useRef(0)
  const [item, setItem] = useState(null)
  const [transitionKey, setTransitionKey] = useState(0)
  const isValidCategory = categoryKey === 'surprise' || allCategories.includes(categoryKey)

  const heading = useMemo(() => {
    if (categoryKey === 'surprise') {
      return 'Surprise Me'
    }

    return categoryMeta[categoryKey]?.title ?? ''
  }, [categoryKey])

  useEffect(() => {
    if (!isValidCategory) {
      return
    }

    setItem(pickRandomContent(categoryKey))
    setTransitionKey((value) => value + 1)
  }, [categoryKey, isValidCategory, location.key])

  if (!isValidCategory) {
    return <Navigate to="/" replace />
  }

  const handleNext = () => {
    setItem(pickRandomContent(categoryKey))
    setTransitionKey((value) => value + 1)
  }

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? 0
  }

  const handleTouchEnd = (event) => {
    const endX = event.changedTouches[0]?.clientX ?? 0
    if (Math.abs(endX - touchStartX.current) > 48) {
      handleNext()
    }
  }

  return (
    <main className="page-shell content-shell">
      <button type="button" className="back-button" onClick={() => navigate('/')}>
        Back
      </button>

      <div className="ambient-grid ambient-grid-subtle" aria-hidden="true">
        <span className="glow glow-a"></span>
        <span className="glow glow-b"></span>
      </div>

      <section className="content-stage" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <header className="content-header">
          <p className="hero-kicker">{heading}</p>
          <h2>{item?.category ? categoryMeta[item.category]?.title ?? heading : heading}</h2>
          <p className="hero-copy">
            {categoryKey === 'surprise'
              ? 'A fresh draw from across all categories and traditions.'
              : categoryMeta[categoryKey]?.description}
          </p>
        </header>

        {item ? (
          <article key={transitionKey} className="content-card">
            <div className="content-meta">
              <span className="content-pill">{traditionLabel[item.tradition]}</span>
              {categoryKey === 'surprise' ? (
                <span className="content-pill content-pill-muted">
                  {categoryMeta[item.category]?.title}
                </span>
              ) : null}
            </div>

            <div className="content-body">
              {item.content.split('\n\n').map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <footer className="content-footer">
              <p className="source-tag">{item.reference}</p>
              <button type="button" className="next-button" onClick={handleNext}>
                Next
              </button>
            </footer>
          </article>
        ) : null}
      </section>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/:categoryKey" element={<ContentPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
