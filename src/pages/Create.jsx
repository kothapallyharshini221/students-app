import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Create = () => {

    let Navigate = useNavigate()

    let [name, setName] = useState("")
    let [course, setCourse] = useState("")
    let [age, setAge] = useState("")
    let [location, setLocation] = useState("")
    let [marks, setMarks] = useState("")
    let [isPresent, setIsPresent] = useState("")

    function handleSubmit(e) {
        e.preventDefault()

        let student = {
            name: name,
            course: course,
            age: age,
            location: location,
            marks: marks,
            isPresent: isPresent === "true"
        }

        async function addStudent() {
            await axios.post(
                "https://students-y8le.onrender.com/students/", student)

            Navigate('/')
        }

        addStudent()
    }
   
    return (
        <div className="create-page">

            {/* Heading */}
            <h1 className="create-title">
                Add Student
            </h1>


            {/* Main Card */}
            <div className="form-card">

                {/* Card Header */}
                <div className="form-card-header">
                    Add New Student
                </div>


                {/* Form */}
                <form onSubmit={handleSubmit}>

                    {/* Name */}
                    <div className="form-field">
                        <label>Name</label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>


                    {/* Course */}
                    <div className="form-field">
                        <label>Course</label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter course"
                            value={course}
                            onChange={(e) => setCourse(e.target.value)}
                            required
                        />
                    </div>


                    {/* Age */}
                    <div className="form-field">
                        <label>Age</label>

                        <input
                            type="number"
                            className="form-control"
                            placeholder="Enter age"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            required
                        />
                    </div>


                    {/* Location */}
                    <div className="form-field">
                        <label>Location</label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter city"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            required
                        />
                    </div>


                    {/* Marks */}
                    <div className="form-field">
                        <label>Marks</label>

                        <input
                            type="number"
                            className="form-control"
                            placeholder="Enter marks"
                            value={marks}
                            onChange={(e) => setMarks(e.target.value)}
                            required
                        />
                    </div>


                    {/* Attendance */}
                    <div className="form-field">
                        <label>Attendance</label>

                        <select
                            className="form-select"
                            value={isPresent}
                            onChange={(e) =>
                                setIsPresent(e.target.value)
                            }
                            required
                        >
                            <option value="">
                                Select Attendance
                            </option>

                            <option value="true">
                                Present
                            </option>

                            <option value="false">
                                Absent
                            </option>
                        </select>
                    </div>


                    {/* Buttons */}
                    <div className="form-buttons">

                        <button
                            type="submit"
                            className="submit-btn"
                        >
                            Add Student
                        </button>

                        <Link
                            to="/"
                            className="cancel-btn"
                        >
                            Cancel
                        </Link>

                    </div>

                </form>

            </div>

        </div>
    )
}

export default Create