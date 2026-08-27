import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import '../App.css'

const Edit = () => {

    const navigate = useNavigate()
    const { id } = useParams()

    const [std, setStd] = useState({})

    const [name, setName] = useState("")
    const [course, setCourse] = useState("")
    const [age, setAge] = useState("")
    const [location, setLocation] = useState("")
    const [marks, setMarks] = useState("")
    const [isPresent, setIsPresent] = useState(false)

    async function getStudent() {

        try {

            const res = await axios.get(`https://students-y8le.onrender.com/students/${id}`
                
            )

            setStd(res.data)
            setName(res.data.name)
            setCourse(res.data.course)
            setAge(res.data.age)
            setLocation(res.data.location)
            setMarks(res.data.marks)
            setIsPresent(res.data.isPresent)

        } catch (error) {

            console.log(error)

        }
    }

    useEffect(() => {
        getStudent()
    }, [id])


    async function handleSubmit(e) {

        e.preventDefault()

        const student = {
            name: name,
            course: course,
            age: age,
            location: location,
            marks: marks,
            isPresent: isPresent
        }

        try {

            await axios.put(
                `https://students-y8le.onrender.com/students/${id}`,student)
            alert("Student updated successfully!")
            navigate('/')

        } catch (error) {

            console.log(error)
             alert("Failed to update student")

        }
    }


    return (

        <div className="edit-page">

            <h1 className="edit-heading">
                Edit Student 
            </h1>


            <div className="edit-student-card">

                {/* Card Header */}

                <div className="edit-card-header">
                    {std.name}
                </div>


                {/* Card Body */}

                <div className="edit-card-body">

                    <form onSubmit={handleSubmit}>

                        {/* Name */}

                        <div className="edit-field">

                            <label>Name</label>

                            <input
                                type="text"
                                className="form-control"
                                value={name}
                                onChange={(e) =>
                                    setName(e.target.value)
                                }
                            />

                        </div>


                        {/* Course */}

                        <div className="edit-field">

                            <label>Course</label>

                            <input
                                type="text"
                                className="form-control"
                                value={course}
                                onChange={(e) =>
                                    setCourse(e.target.value)
                                }
                            />

                        </div>


                        {/* Age */}

                        <div className="edit-field">

                            <label>Age</label>

                            <input
                                type="number"
                                className="form-control"
                                value={age}
                                onChange={(e) =>
                                    setAge(e.target.value)
                                }
                            />

                        </div>


                        {/* Location */}

                        <div className="edit-field">

                            <label>Location</label>

                            <input
                                type="text"
                                className="form-control"
                                value={location}
                                onChange={(e) =>
                                    setLocation(e.target.value)
                                }
                            />

                        </div>


                        {/* Marks */}

                        <div className="edit-field">

                            <label>Marks</label>

                            <input
                                type="number"
                                className="form-control"
                                value={marks}
                                onChange={(e) =>
                                    setMarks(e.target.value)
                                }
                            />

                        </div>


                        {/* Attendance */}

                        <div className="edit-field">

                            <label>Attendance</label>

                            <select
                                className="form-select"
                                value={isPresent}
                                onChange={(e) =>
                                    setIsPresent(
                                        e.target.value === "true"
                                    )
                                }
                            >

                                <option value="true">
                                    Present
                                </option>

                                <option value="false">
                                    Absent
                                </option>

                            </select>

                        </div>


                        {/* Buttons */}

                        <div className="edit-action-buttons">

                            <button
                                type="submit"
                                className="btn btn-primary"
                            >
                                Edit Student
                            </button>

                            <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => navigate('/')}
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>
    )
}

export default Edit