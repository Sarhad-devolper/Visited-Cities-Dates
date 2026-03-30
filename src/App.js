import logo from "./images/logo.svg";
import "./App.css";
import React, { useState } from "react";
import Title from "./components/Title";
import Modal from "./components/Modal";
import EventList from "./components/EventList";
import NewCityForm from "./components/NewCityForm";

function App() {

  const [showModal, setShowModal] = useState(false);
  const [showEvents, setShowEvents] = useState(true);

  const [events, setEvents] = useState([]);

  const handlClick = (id) => {
    setEvents(
      events.filter((event) => {
        return id !== event.id;
      }),
    );
  };

  const addTitle = (event) => {
    setEvents((prevEvents) => {
      return [...prevEvents, event]
    })
    setShowModal(false)
  }

  
  const handleClose = () => {
    setShowModal(false)
  }
  const handleOpen = () => {
    setShowModal(true)
  }


  const subtitle = "Biggest Citys"

  return (
    <div className="App">
      <Title mytitle="My Favorite Citys" mysubtitle={subtitle}/>

      {showEvents && (
        <>
        <br />
          <button onClick={() => setShowEvents(false)}>Hide</button>
        </>
      )}
      {!showEvents && (
        <>
        <br />
          <button onClick={() => setShowEvents(true)}>Show</button>
        </>
      )}
      {
        showEvents && <EventList events={events} handlClick={handlClick}/>
      }

        {showModal && <Modal issaleModal={true}>
            
             <NewCityForm addTitle={addTitle}/>

        </Modal>}

        <br />
        <br />
        <button onClick={handleOpen}>Add Visited City</button>

    
    </div>
  );
}

export default App;
