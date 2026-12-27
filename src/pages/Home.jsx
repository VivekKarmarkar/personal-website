import BenchButton from '../components/BenchButton'
import Layout from '../components/Layout'
import Story from '../components/Story'

export default function Home() {
  return (
    <div className="home">
      <BenchButton />
      <Layout>
        <Story />
      </Layout>
    </div>
  )
}
