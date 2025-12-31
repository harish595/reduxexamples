import React from 'react'
import CakesComponent from './components/CakesComponent'
import { Provider } from 'react-redux'
import store from './reduxstore/store'
import UsersDisplay from './components/UsersDisplay'

const App = () => {
  return (
    <Provider store={store}>
      <CakesComponent/>
      <hr />
      <br />
      <hr />
      <UsersDisplay/>
    </Provider>
  )
}

export default App