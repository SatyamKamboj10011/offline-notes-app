import {useState} from "react";
import { addNote } from "../notesdb";

function AddNotes({ onNoteAdded }) {
    const [noteText, setNoteText] = useState("")

    const handleAddNote = async () => {
        if (!noteText.trim()) return; // it prevents adding empty notes

        await addNote ({
            text: noteText,
            createdAt: new Date().toLocaleString()
        })
        setNoteText("")   //set the input field to empty after adding the note
        onNoteAdded()
    }

    return (
        <div className="add-note-container">
            <h2>Add a Note</h2>

        {/* // input field for the note text and a button to save the note. The input field is controlled by 
        // the noteText state, and the button triggers the handleAddNote function when clicked. */}
            <input className="note-input"
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Enter your notes here" 
            />
            <button className="save-btn" onClick={handleAddNote}>Save Note</button>
        </div>
    )
}
export default AddNotes
