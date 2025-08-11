import AppRoutes from './routes'
import Layout from './components/Layout'

function App() {
  return (
    <div className="App">
      <Layout>
        <AppRoutes />
      </Layout>
    </div>
  )
}

export default App 