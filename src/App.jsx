import './App.css'
import Function_Example from './components/Function_Example'
import Event_Example from './components/Event_Example'
import ArrayList from './components/ArrayList'
import Object_Example from './components/Object_Example'
import ConditionalStatement from './components/ConditionalStatement'
import Message from './components/Message'
import Student from './components/Student'
import { PassingNumberProps, PasssingBoolean, PassingObject, PassingArray, Passingimage } from './components/PassingValuesProps'
import Accordion from './components/Accordion'
import Card from './components/Card'

function App() {
  const student = { name: "Rushikesh", age: "25", city: "Satara" };
  const subjects = ["Html", "Css", "Js", "C#", "Dot Net"]
  const imgurl = ["https://royalenfield.com.au/wp-content/uploads/2024/01/SG650-Hero-White-Right.png"];


  return (
    <>
      <h1>Welcome To React Bhai</h1>
      {/* <Function_Example />
       <Event_Example />
       <ArrayList /> */}
      {/* <Object_Example /> */}
      {/* <ConditionalStatement /> */}

      <div className="container">
        <div className="row">
          <Message text="Hello Its Rushikesh" />

          <hr />
          <Student name="Rushikesh" age="22" city="Satara" />
          <hr />
          <Student name="Rajesh" age="28" city="Pune" />
          <hr />
          <h2>Passing Numbers</h2>
          <PassingNumberProps marks={78} />
          <PassingNumberProps marks={56} />

          <hr />
          <PasssingBoolean isAdmin={true} />
          <hr />
          <PassingObject info={student} />
          <hr />
          <h2>Passing Array Values</h2>
          <PassingArray list={subjects} />
          <hr />
          <h2>Passing Image</h2>
          <Passingimage photo={imgurl} />
          <hr />
          <h2>Passing accordion :</h2>
          <Accordion title1="What is React?"
            content1="React is a JavaScript library for building UI." title2="What are Props?"
            content2="Props are used to pass data from parent to child." />
         <hr/>
         <h2>Passing Card</h2>
         <Card photo={imgurl} title="Shotgun 650"
            content="The Royal Enfield Shotgun 650 is a bobber-style motorcycle powered by a 648cc parallel-twin engine"/>

        </div>
      </div>
    </>
  )
}

export default App
