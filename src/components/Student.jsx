import axios from 'axios'
import React from 'react'
import { Link } from 'react-router-dom'

const Student = (props) => {

    // Delete student
    async function handleDelete(stdId) {

        try {

            await axios.delete(
                `https://students-y8le.onrender.com/students/${stdId}`
            )

            window.location.reload()

        } catch (error) {

            console.log(error)

        }
    }


    return (

        <div
            className={`card student-card ${
                props.selected
                    ? props.std.isPresent
                        ? "present-card"
                        : "absent-card"
                    : ""
            }`}
            onClick={props.onClick}
        >

            <div className="card-body">

                <h5 className="card-title">
                    Name : {props.std.name}
                </h5>

                <p className="card-text">
                    Course : {props.std.course}
                </p>

                <p className="card-text">
                    Age : {props.std.age}
                </p>

                <p className="card-text">
                    Location : {props.std.location}
                </p>

                <p className="card-text">
                    Marks : {props.std.marks}
                </p>

               {props.std.isPresent ? (
    <span className="attendance-badge present-badge">
        ✓ Present
    </span>
) : (
    <span className="attendance-badge absent-badge">
        ✕ Absent
    </span>
)}
                <div className="student-actions">
 
                    <Link
                        className="action-btn view-btn"
                        to={`/view/${props.std.id}`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <span className="button-icon">👁</span>
                        View
                    </Link>


                    <Link
                        className="action-btn edit-btn"
                        to={`/edit/${props.std.id}`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <span className="button-icon">✎</span>
                        Edit
                    </Link>

                    <button
                        className="action-btn delete-btn"
                        onClick={(e) => {

                            e.stopPropagation()

                            handleDelete(props.std.id)

                        }}
                    >
                        <span className="button-icon">🗑</span>
                        Delete
                    </button>

                </div>

            </div>

        </div>
    )
}

export default Student