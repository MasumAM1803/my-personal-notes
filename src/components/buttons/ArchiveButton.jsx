import React from 'react';
 
function ArchiveButton({ id, onArchive, archived }) {
  return <button className='contact-item__delete' onClick={() => onArchive(id)}>{archived ? "Pindahkan" : "Arsipkan"}</button>
}
 
export default ArchiveButton;