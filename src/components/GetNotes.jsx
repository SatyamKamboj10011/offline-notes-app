import { useEffect, useState } from "react";
import { getAllNotes } from "../notesdb";



function GetNotes({refresh}){
    const [notes, setNotes] = useState([]);


    useEffect (() => {
        fetchNotes()

        //so it refreshes the notes list when user enters a new note
}, [refresh])


//fetches all the notes from Indexdb and  updates the state
//await waits for the notes before continuing

const fetchNotes = async () => {
    const allNotes = await getAllNotes()
    setNotes(allNotes)
}

    return (
        <div className="notes-container">
            <h2>All Notes</h2>

            {/* condition checks if lenght = 0 then it shows the message otherwise it shows the list of notes */}
            {notes.length === 0 ? (
                <p className="empty-msg">No notes yet. Add one above</p>
            ) : (
            <ul className="notes-list">
                {notes.map(note => (

                    //unque key for each note and displays the text and createdAt date
                    <li key={note.id} className="note-item">
                        <p className="note-text">{note.text}</p>
                        <small className="note-data">{note.createdAt}</small>
                    </li>
                ))}

            </ul>
            )}
        </div>

    )
}
export default GetNotes