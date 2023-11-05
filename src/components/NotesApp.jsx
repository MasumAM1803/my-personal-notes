import React from "react";
import NoteList from "./NoteList";
import ArchiveList from "./ArchiveList";
import { getData } from "./utils/data";

class NotesApp extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            notes: getData(),
            archived: getData(),
        }

        this.onAddNotesHandler = this.onAddNotesHandler.bind(this);
        this.onDeleteNotesHandler = this.onDeleteNotesHandler.bind(this);
        this.onArchiveNotesHandler = this.onArchiveNotesHandler.bind(this);
    }

    onAddNotesHandler({ title, body, archived, createAt }) {
        this.setState((prevState) => {
            return {
                notes: [
                    ...prevState.notes,
                    {
                        id: +new Date(),
                        title,
                        body,
                        archived,
                        createAt,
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
        const notes = this.state.notes.filter(note => note.id != id);
        this.setState({ notes })
    }

    render() {
        return (
            <div className="notes-app">
                <div className="form-section">
                    <h1>Buat Catatan</h1>
                </div>
                <div className="list-section">
                    {/* <h1>Catatan Aktif</h1> */}
                    <NoteList notes={this.state.notes} onDelete={this.onDeleteNotesHandler} onArchive={this.onArchiveNotesHandler} />
                    {/* <h1>Arsip</h1> */}
                    {/* <ArchiveList notes={this.state.notes} onDelete={this.onDeleteNotesHandler} onArchive={this.onArchiveNotesHandler} /> */}
                </div>
            </div>
        )
    }
}

export default NotesApp;