import React from 'react';
import NoteItemHeading from './NoteItemHeading';
import NoteItemBody from './NoteItemBody';
import DeleteButton from './buttons/DeleteButton';
import ArchiveButton from './buttons/ArchiveButton';

function ContactItem({ id, title, body, archived, createdAt, onDelete, onArchive }) {
  return (
    <>
      <div className="contact-item">
        <NoteItemHeading title={title} createdAt={createdAt} />
        <NoteItemBody body={body} />
        <DeleteButton id={id} onDelete={onDelete} />
        <ArchiveButton id={id} archived={archived} onArchive={onArchive} />
      </div>
    </>
  )
}
 
export default ContactItem;