import React from "react";

function NoteItemHeading({ title, createAt }) {
    return (
        <div className="">
            <h3 className="">{title}</h3>
            <p className="">{createAt}</p>
        </div>
    )
}

export default NoteItemHeading;