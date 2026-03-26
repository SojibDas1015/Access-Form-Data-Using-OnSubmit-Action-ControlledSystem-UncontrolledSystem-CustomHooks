import { createContext } from 'react'
import './App.css'
import ActionSubmit from './Component/ActionSubmit/ActionSubmit'
import ControlledForm from './Component/ControlledForm/ControlledForm'
import HookForm from './Component/HookForm/HookForm'
import OnSubmit from './Component/OnSubmit/OnSubmit'
import ProductManagement from './Component/ProductManagement/ProductManagement'
import UnControlledFromUseRef from './Component/UnControlledFromUseRef/UnControlledFromUseRef'

export const DataContext = createContext('');

function App() {
  const gift = 'Diamond'
  const gift2 = 'Gold'
  return (
    <>
      <DataContext value={{gift, gift2}}>
        <header style={{ marginBottom: '100px' }}>
          <ProductManagement></ProductManagement>
        </header>
        <OnSubmit></OnSubmit>
        <ActionSubmit></ActionSubmit>
        <ControlledForm></ControlledForm>
        <UnControlledFromUseRef></UnControlledFromUseRef>
        <HookForm></HookForm>
      </DataContext>

    </>
  )
}

export default App
