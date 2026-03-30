import React from 'react'
import style from './EventList.Moduls.css'

export default function EventList(props) {
  return (
    <div>
        { props.events.map((event, index) => (
                  <div id="card" key={event.id}>
                    <h2>{index + 1} - {event.title}</h2>
                    <button id="btn" onClick={() => props.handlClick(event.id)}>Delete</button>
                  </div>
                ))}
    </div>
  )
}
 