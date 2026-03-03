import styles from '../styles/layout.module.css'

export default function Layout(props) {
  return (
    <div className={styles.layout}>
      <h1 className={styles.title}>CrewAI Content Production</h1>
      <p className={styles.subtitle}>
        Generate SEO-optimized articles with an AI editorial team
      </p>
      {props.children}
    </div>
  )
}
