import BenchButton from '../components/BenchButton'
import ScrollButton from '../components/ScrollButton'
import Layout from '../components/Layout'
import Story from '../components/Story'

export default function Home() {
  return (
    <div className="home">
      <ScrollButton />
      <BenchButton />
      <Layout>
        <Story />
      </Layout>
    </div>
  )
}
