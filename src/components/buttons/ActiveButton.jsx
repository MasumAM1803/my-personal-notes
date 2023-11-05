import React from 'react';
 
function ActiveButton({ id, onArchive }) {
  return <button className='' onClick={() => onActive(id)}>Pindahkan</button>
}
 
export default ActiveButton;