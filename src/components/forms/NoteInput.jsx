import React from 'react';
 
class NoteInput extends React.Component {
 constructor(props) {
    super(props);

    this.state = {
        title: '',
        body: '',
        charaLeft: 50,
    }

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitChangeEventHandler = this.onSubmitChangeEventHandler.bind(this);
 }

 onTitleChangeEventHandler(event) {
    this.setState(() => {
        if (event.target.value.length > 50) {
            return {
                title: event.target.value.slice(0, 50)
            };
        } else {
            return {
                title: event.target.value
            };
        }
    });
 }

 onBodyChangeEventHandler(event) {
    this.setState(() => {
        return {
            body: event.target.value
        }
    })
 }


 onSubmitChangeEventHandler(event) {
    event.preventDefault();
    this.props.addNote(this.state);
 }

 render() {
   return (
     <form className='note-input' onSubmit={this.onSubmitChangeEventHandler}>
       <input type="text" placeholder="Title" value={this.state.title} onChange={this.onTitleChangeEventHandler} />
       <p className={this.state.title.length ? '' : 'd-none'}>Max Karakter: {50 - this.state.title.length}</p>
       <textarea rows={5} style={{ resize: 'none'}} placeholder="Body" value={this.state.body} onChange={this.onBodyChangeEventHandler} />
       <button type="submit">Tambah</button>
     </form>
   )
 }
}
 
export default NoteInput;