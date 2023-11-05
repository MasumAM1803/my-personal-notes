import React from 'react';
import NoteItemHeading from './NoteItemHeading';
import NoteItemBody from './NoteItemBody';
import DeleteButton from './buttons/DeleteButton';
import ArchiveButton from './buttons/ArchiveButton';
import ActiveButton from './buttons/ActiveButton';

function ContactItem({ title, body, archived, createAt, id, onDelete, onArchive }) {
  if(archived === false) {
    return (
      <>
        <h1>Catatan Aktif</h1>
        <div className="contact-item">
          <NoteItemHeading title={title} createAt={createAt} />
          <NoteItemBody body={body} />
          <DeleteButton id={id} onDelete={onDelete} />
          <ArchiveButton id={id} onArchive={onArchive} />
        </div>
      </>
    );
  } else if (archived === true) {
    return (
      <>
        <h1>Arsip</h1>
        <div className="contact-item">
          <NoteItemHeading title={title} createAt={createAt} />
          <NoteItemBody body={body} />
          <DeleteButton id={id} onDelete={onDelete} />
          <ActiveButton id={id} onArchive={onArchive} />
        </div>
      </>
    )
  }
}
 
export default ContactItem;