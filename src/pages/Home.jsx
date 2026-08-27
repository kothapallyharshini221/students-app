import React, { useEffect, useState } from 'react'
import Student from '../components/Student'
import axios from 'axios'
import { Link } from 'react-router-dom'
import '../App.css'

const Home = () => {

    const [students, setStudents] = useState([])
    const [selectedStudent, setSelectedStudent] = useState(null)

    async function getStudents() {
        try {
            const res = await axios.get("https://students-y8le.onrender.com/students/")
            console.log(res.data)
            setStudents(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getStudents()
    }, [])
     window.location.reload
    return (
        <div>

            <header className="bg-info text-dark text-center py-4 shadow">

                <h1 className="fw-bold mb-1">
                    Student Management
                </h1>

                <p className="mb-0 text-dark-emphasis fs-6">
                    Manage student details, courses, marks and attendance
                </p>

            </header>

            <div className="text-center my-4">

                <Link
                    className="btn btn-dark shadow-lg rounded-3 px-4 py-2 add-btn"
                    to="/create"
                >
                    + Add Student
                </Link>

            </div>


            <div className="container-fluid px-5">

                <div className="row">

                    {students.map((student) => (

                        <div
                            className="col-4 mt-3 px-2"
                            key={student.id}
                        >

                            <Student
                                std={student}
                                selected={selectedStudent === student.id}
                                onClick={() =>
                                    setSelectedStudent(student.id)
                                }
                            />

                        </div>

                    ))}

                </div>

            </div>

        </div>
    )
}

export default Home