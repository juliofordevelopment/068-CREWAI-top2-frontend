import Head from 'next/head'
import Layout from '../components/layout'
import ArticleGenerator from '../components/article-generator'

export default function Home() {
  return (
    <div>
      <Head>
        <title>CrewAI Content Production</title>
        <meta name="description" content="AI-powered content production with CrewAI" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Layout>
        <ArticleGenerator />
      </Layout>
    </div>
  )
}
