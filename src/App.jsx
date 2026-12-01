
import AppRouter from "./routers/AppRouter"

import ErrorBoundary from './components/ErrorBoundary'
function App() {

  return (

    <>
      <ErrorBoundary>
        <AppRouter />
      </ErrorBoundary>
    </>
  )
}

export default App
