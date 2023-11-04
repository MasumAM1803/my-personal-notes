import React from "react";

function NoteItemHeading({ title, createdAt }) {
    return (
        <div className="">
            <h3 className="">{title}</h3>
            <p className="">{createdAt}</p>
        </div>
    )
}

export default NoteItemHeading;