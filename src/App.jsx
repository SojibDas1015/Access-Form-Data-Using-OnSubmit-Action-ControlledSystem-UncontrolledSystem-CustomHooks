import './App.css'
import ActionSubmit from './Component/ActionSubmit/ActionSubmit'
import ControlledForm from './Component/ControlledForm/ControlledForm'
import HookForm from './Component/HookForm/HookForm'
import OnSubmit from './Component/OnSubmit/OnSubmit'
import UnControlledFromUseRef from './Component/UnControlledFromUseRef/UnControlledFromUseRef'

function App() {
  return (
    <>
      <OnSubmit></OnSubmit>
      <ActionSubmit></ActionSubmit>
      <ControlledForm></ControlledForm>
      <UnControlledFromUseRef></UnControlledFromUseRef>
      <HookForm></HookForm>
    </>
  )
}

export default App
