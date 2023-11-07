import React from "react";
import NoteList from "./NoteList";
import NoteInput from "./forms/NoteInput";
import { getInitialData } from "./utils/index";

class NotesApp extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            notes: getInitialData(),
        }

        this.onAddNotesHandler = this.onAddNotesHandler.bind(this);
        this.onDeleteNotesHandler = this.onDeleteNotesHandler.bind(this);
        this.onArchiveNotesHandler = this.onArchiveNotesHandler.bind(this);
    }

    onAddNotesHandler({ title, body }) {
        this.setState((prevState) => {
            return {
                notes: [
                    ...prevState.notes,
                    {
                        id: +new Date(),
                        title,
                        body,
                        archived: false,
                        createdAt: +new Date(),
                    }
                ]
            }
        })
    }

    onDeleteNotesHandler(id) {
        const notes = this.state.notes.filter(note => note.id != id);
        this.setState({ notes })
    }

    onArchiveNotesHandler(id) {
    let notes = this.state.notes.filter(note => note.id == id);
        const filteredNotes = notes.map((note) => {
            if(note.archived === false) {
                note.archived = true
            } else {
                note.archived = false
            }
        })
        this.setState({ filteredNotes })
    }

    render() {
        return (
            <div className="notes-app">
                <div className="note-input">
                    <h1 className="note-app__header">Buat Catatan</h1>
                    <NoteInput addNote={this.onAddNotesHandler} />
                </div>
                <div className="note-app__body">
                    <NoteList headingText="Catatan Aktif" notes={this.state.notes.filter(note => !note.archived)} onDelete={this.onDeleteNotesHandler} onArchive={this.onArchiveNotesHandler} />
                    <NoteList headingText="Arsip" notes={this.state.notes.filter(note => note.archived)} onDelete={this.onDeleteNotesHandler} onArchive={this.onArchiveNotesHandler}/>
                </div>
            </div>
        )
    }
}

export default NotesApp;