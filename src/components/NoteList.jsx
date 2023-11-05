import React from 'react';
import NoteItem from './NoteItem';
import ArchiveItem from './ArchiveItem';
 
function NoteList({ notes, onDelete, onArchive }) {
 return (
   <div className="">
     {
       notes.map((note) => (
         <NoteItem 
          key={note.id} 
          id={note.id} 
          onDelete={onDelete}
          onArchive={onArchive}
          {...note} />
       ))
     }
   </div>
 );
}
 
// class NoteList extends React.Component {
//   constructor(props) {
//     super(props);

//     this.state = {
//       archived: false,
//     }

//     this.onArchivedChangeEventHandler = this.onArchivedChangeEventHandler.bind(this)
//   }

//   onArchivedChangeEventHandler(event) {
//     this.setState(() => {
//       if (event.target.value === false) {
//         return {
//           archived: true
//         }
//       } else {
//         return {
//           archived: false
//         }
//       }
//     })
//   }

//   render() {
//     if (this.state.archived === true) {
//       return (
//         <div className="">
//           {
//             notes.map((note) => (
//               <NoteItem 
//                 key={note.id} 
//                 id={note.id} 
//                 onDelete={onDelete}
//                 onArchive={onArchive}
//                 {...note} />
//             ))
//           }
//       </div>
//       )
//     }
//   }
// }

export default NoteList;