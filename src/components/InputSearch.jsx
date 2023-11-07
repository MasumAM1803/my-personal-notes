import React from 'react';
 
class InputSearch extends React.Component {
 constructor(props) {
    super(props);

    this.state = {
        query: '',
    }
    this.onQueryChangeEventHandler = this.onQueryChangeEventHandler.bind(this);
    this.onSubmitChangeEventHandler = this.onSubmitChangeEventHandler.bind(this);
 }

 onQueryChangeEventHandler(event) {
    this.setState(() => {
        return {
            query: event.target.value
        }
    })
 }

 onSubmitChangeEventHandler(event) {
    event.preventDefault();
    this.props.searchNote(this.state);
 }

 render() {
   return (
     <form className='note-input' onSubmit={this.onSubmitChangeEventHandler}>
       <input type="text" placeholder="Search..." value={this.state.query} onChange={this.onQueryChangeEventHandler} />
       <button type="submit">Search</button>
     </form>
   )
 }
}
 
export default InputSearch;