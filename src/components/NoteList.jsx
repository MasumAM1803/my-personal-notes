import React from 'react';
import NoteItem from './NoteItem';
 
function NoteList({ headingText, notes, onDelete, onArchive }) {
 return (
   <div className="">
      <h1>{headingText}</h1>
     {
        notes.length === 0 ? (
          <p>Tidak ada data</p>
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
 );
}
export default NoteList;