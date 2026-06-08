import Student from "./assets/component/Student";
import StudentClass from "./assets/component/StudentClass";
import Jsxex from "./assets/jsxconcept/Jsxex";
import Welcome from "./assets/props/Welcome";

function App() {
  return (
   <>
   {/* <Student title="react"/>
   <StudentClass/>
   <Jsxex/> */}
   <Welcome name="lavi" course="react" duration="12 weeks" />
   </>
  );
}

export default App;