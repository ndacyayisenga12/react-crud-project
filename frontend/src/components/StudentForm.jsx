import { useState } from 'react'

const StudentForm = ({
  addStudent,
  editingStudent,
  updateStudent
}) => {

  const [formData, setFormData] = useState({
    name: editingStudent?.name || '',
    age: editingStudent?.age || '',
    className: editingStudent?.className || ''
  })

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {

    e.preventDefault()

    if(editingStudent){

      updateStudent(formData)

    }else{

      addStudent(formData)
    }

    setFormData({
      name:'',
      age:'',
      className:''
    })
  }

  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-lg rounded-xl p-6 mb-8"
    >

      <div className="grid md:grid-cols-3 gap-4">

        <input
          type="text"
          name="name"
          placeholder="Student Name"
          required
          value={formData.name}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          required
          value={formData.age}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <input
          type="text"
          name="className"
          placeholder="Class"
          required
          value={formData.className}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

      </div>

      <button
        type="submit"
        className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
      >

        {editingStudent ? 'Update Student' : 'Add Student'}

      </button>

    </form>
  )
}

export default StudentForm