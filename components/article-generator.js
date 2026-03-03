import styles from '../styles/article-generator.module.css'
import { useState, useEffect, useRef } from 'react'

export default function ArticleGenerator() {
  // State variables (like variables that React watches for changes)
  const [topics, setTopics] = useState([])         // available topics from backend
  const [selectedTopic, setSelectedTopic] = useState('')  // which topic the user picked
  const [article, setArticle] = useState(null)     // the generated article
  const [loading, setLoading] = useState(false)     // are we waiting for the backend?
  const [error, setError] = useState(null)          // any error message
  const didFetchRef = useRef(false)

  // Fetch available topics when the page loads (same pattern as To Do app)
  useEffect(() => {
    if (didFetchRef.current === false) {
      didFetchRef.current = true
      fetchTopics()
    }
  }, [])

  async function fetchTopics() {
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_API_URL + '/articles/topics')
      const json = await res.json()
      setTopics(json.topics)
      if (json.topics.length > 0) {
        setSelectedTopic(json.topics[0])
      }
    } catch (err) {
      setError('Could not connect to backend. Is the server running on port 8000?')
    }
  }

  async function handleGenerate() {
    setLoading(true)
    setError(null)
    setArticle(null)

    try {
      const res = await fetch(process.env.NEXT_PUBLIC_API_URL + '/articles/generate', {
        method: 'POST',
        body: JSON.stringify({ topic: selectedTopic }),
        headers: {
          'Content-Type': 'application/json'
        }
      })

      if (res.ok) {
        const json = await res.json()
        setArticle(json)
      } else {
        setError('Something went wrong generating the article. Please try again.')
      }
    } catch (err) {
      setError('Could not connect to backend. Is the server running on port 8000?')
    }

    setLoading(false)
  }

  return (
    <div className={styles.container}>
      {/* Topic selection */}
      <div className={styles.inputSection}>
        <label className={styles.label}>Select a topic:</label>
        <select
          className={styles.select}
          value={selectedTopic}
          onChange={(e) => setSelectedTopic(e.target.value)}
          disabled={loading}
        >
          {topics.map((topic) => (
            <option key={topic} value={topic}>{topic}</option>
          ))}
        </select>
        <button
          className={styles.generateBtn}
          onClick={handleGenerate}
          disabled={loading || !selectedTopic}
        >
          {loading ? 'Generating... (this takes a few minutes)' : 'Generate Article'}
        </button>
      </div>

      {/* Error message */}
      {error && (
        <div className={styles.error}>{error}</div>
      )}

      {/* Loading indicator */}
      {loading && (
        <div className={styles.loading}>
          <p>The AI editorial team is working on your article...</p>
          <p>1. Researcher is gathering data</p>
          <p>2. Writer is drafting the article</p>
          <p>3. Editor is reviewing and polishing</p>
          <p>4. SEO Specialist is optimizing</p>
        </div>
      )}

      {/* Generated article */}
      {article && (
        <div className={styles.articleSection}>
          <h2 className={styles.seoTitle}>{article.seo_title}</h2>

          <div className={styles.metaBox}>
            <p><strong>Meta Description:</strong> {article.meta_description}</p>
            <p><strong>Keywords:</strong> {article.target_keywords.join(', ')}</p>
          </div>

          <div className={styles.articleBody}>
            {article.optimized_article}
          </div>
        </div>
      )}
    </div>
  )
}
