import React from "react";
// import { formattedDate } from "./utils/formatDate"

function NoteItemHeading({ title, createdAt }) {
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    };
    return (
        <div className="">
            <h3 className="">{title}</h3>
            <p className="">{new Date(createdAt).toLocaleDateString("id-ID", options)}</p>
            {/* <p className="">{formattedDate(createdAt)}</p> */}
        </div>
    )
}

export default NoteItemHeading;