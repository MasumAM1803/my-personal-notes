import React from "react";
import NoteList from "./NoteList";
import NoteInput from "./forms/NoteInput";
import { getInitialData } from "./utils/index";
import InputSearch from "./InputSearch";

class NotesApp extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            notes: getInitialData(),
            query: '',
        }

        this.onAddNotesHandler = this.onAddNotesHandler.bind(this);
        this.onSearchNotesHandler = this.onSearchNotesHandler.bind(this);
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

    onSearchNotesHandler({ query }) {
        this.setState(() => {
            return {
                query: query.toLowerCase()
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
                    <InputSearch searchNote={this.onSearchNotesHandler}/>
                    <NoteList headingText="Catatan Aktif" notes={!this.state.query ?  this.state.notes.filter(note => !note.archived) : this.state.notes.filter(note => !note.archived && note.title.toLowerCase().includes(this.state.query))} onDelete={this.onDeleteNotesHandler} onArchive={this.onArchiveNotesHandler} />
                    <NoteList headingText="Arsip" notes={!this.state.query ?  this.state.notes.filter(note => note.archived) : this.state.notes.filter(note => note.archived && note.title.toLowerCase().includes(this.state.query))} onDelete={this.onDeleteNotesHandler} onArchive={this.onArchiveNotesHandler}/>
                </div>
            </div>
        )
    }
}

export default NotesApp;