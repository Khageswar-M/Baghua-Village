import { BrowserRouter } from "react-router-dom"

import AppRoutes from "./components/routes/AppRoutes"

const App = () => {
  return (
    <BrowserRouter>
      <AppRoutes/>
    </BrowserRouter>
  )
}

export default App