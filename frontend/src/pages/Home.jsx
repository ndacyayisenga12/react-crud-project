import { useEffect, useState } from 'react'

import API from '../services/api'

import Navbar from '../components/Navbar'
import StudentForm from '../components/StudentForm'
import StudentTable from '../components/StudentTable'

const Home = () => {

  const [students, setStudents] = useState([])

  const [editingStudent, setEditingStudent] = useState(null)

  const fetchStudents = async () => {

    const response = await API.get('/students')

    setStudents(response.data)
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  const addStudent = async (student) => {

    await API.post('/students', student)

    fetchStudents()
  }

  const deleteStudent = async (id) => {

    await API.delete(`/students/${id}`)

    fetchStudents()
  }

  const editStudent = (student) => {

    setEditingStudent(student)
  }

  const updateStudent = async (student) => {

    await API.put(
      `/students/${editingStudent.id}`,
      student
    )

    setEditingStudent(null)

    fetchStudents()
  }

  return (

    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-6xl mx-auto p-6">

        <StudentForm
          addStudent={addStudent}
          editingStudent={editingStudent}
          updateStudent={updateStudent}
        />

        <StudentTable
          students={students}
          deleteStudent={deleteStudent}
          editStudent={editStudent}
        />

      </div>

    </div>
  )
}

export default Home