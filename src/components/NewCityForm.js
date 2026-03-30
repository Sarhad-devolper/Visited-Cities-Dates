import { useState } from 'react'
import './NewCityForm.css'

export default function NewCityForm(props) {

    const [title, setTitle] = useState('')
    const [date, setDate] = useState('')

    const resetForm = () => {
        setTitle('')
        setDate('')
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const event = {
            title: title,
            date: date,
            id: Math.floor(Math.random() * 1000)
        }

        props.addTitle(event)

        resetForm()
    }


  return (

    <form className='new-event-form' onSubmit={handleSubmit}>
        <label>
            <span>City Name:</span>
            <input type="text" onChange={(e) => setTitle(e.target.value)}
                   value={title}
            />
        </label>
        <label>
            <span>Visit Date:</span>
            <input type="date" onChange={(e) => setDate(e.target.value)}
                   value={date}
            />
        </label>
        <button>Submit</button>

    </form>
  )
}
