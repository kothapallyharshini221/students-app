import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import '../App.css'


const View = () => {

    const [std, setStd] = useState({})
    const { id } = useParams()

    async function getStudent() {
        try {
            const res = await axios.get( `https://students-y8le.onrender.com/students/${id}`)

            setStd(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getStudent()
    }, [id])

    return (
        <div className="view-page">

            <h1 className="view-heading">
                Details Page
            </h1>

            <div className="student-details-card">

                <div className="student-details-header">
                    {std.name}
                </div>

                <div className="student-details-body">

                    <h4>
                        Name : {std.name}
                    </h4>

                    <p>
                        <strong>Age :</strong> {std.age}
                    </p>

                    <p>
                        <strong>Course :</strong> {std.course}
                    </p>

                    <p>
                        <strong>Location :</strong> {std.location}
                    </p>

                    <p>
                        <strong>Marks :</strong> {std.marks}
                    </p>

                    <div className="student-status">

                        {std.isPresent ? (
                            <span className="badge bg-success">
                                Present
                            </span>
                        ) : (
                            <span className="badge bg-danger">
                                Absent
                            </span>
                        )}

                        <Link
                            className="btn btn-warning btn-sm"
                            to="/"
                        >
                            Home
                        </Link>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default View