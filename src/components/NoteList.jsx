import React from 'react';
import NoteItem from './NoteItem';
 
function NoteList({ headingText, notes, onDelete, onArchive }) {
 return (
  <>
   <div className='note-app__header'>
    <h1>{headingText}</h1>
   </div>
   <div className="notes-list">
     {
        notes.length === 0 ? (
          <p className='notes-list__empty-message'>Tidak ada data</p>
        ) : (
          notes.map((note) => (
          <NoteItem 
            key={note.id} 
            id={note.id} 
            onDelete={onDelete}
            onArchive={onArchive}
            {...note} />
        ))
       )
     }
   </div>
  </>
 );
}
export default NoteList;