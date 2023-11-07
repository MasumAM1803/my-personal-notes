import React from 'react';
import NoteItemContent from './NoteItemContent';
import DeleteButton from './buttons/DeleteButton';
import ArchiveButton from './buttons/ArchiveButton';

function ContactItem({ id, title, body, archived, createdAt, onDelete, onArchive }) {
  return (
    <>
      <div className="note-item">
        <NoteItemContent title={title} createdAt={createdAt} body={body} />
        <div className='note-item__action'>
          <DeleteButton id={id} onDelete={onDelete} />
          <ArchiveButton id={id} archived={archived} onArchive={onArchive} />
        </div>
      </div>
    </>
  )
}
 
export default ContactItem;