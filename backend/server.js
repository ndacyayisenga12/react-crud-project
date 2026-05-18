const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

let students = []

// GET ALL STUDENTS
app.get('/students', (req, res) => {
  res.json(students)
})

// ADD STUDENT
app.post('/students', (req, res) => {

  const student = {
    id: Date.now(),
    ...req.body
  }

  students.push(student)

  res.json({
    message: 'Student added successfully',
    student
  })
})

// DELETE STUDENT
app.delete('/students/:id', (req, res) => {

  const id = parseInt(req.params.id)

  students = students.filter(
    student => student.id !== id
  )

  res.json({
    message: 'Student deleted successfully'
  })
})

// UPDATE STUDENT
app.put('/students/:id', (req, res) => {

  const id = parseInt(req.params.id)

  students = students.map(student => {

    if(student.id === id){
      return {
        ...student,
        ...req.body
      }
    }

    return student
  })

  res.json({
    message: 'Student updated successfully'
  })
})

app.listen(5000, () => {
  console.log('Server running on port 5000')
})