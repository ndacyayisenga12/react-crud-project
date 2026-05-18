const StudentTable = ({
  students,
  deleteStudent,
  editStudent
}) => {

  return (

    <div className="bg-white shadow-lg rounded-xl overflow-hidden">

      <table className="w-full">

        <thead className="bg-blue-600 text-white">

          <tr>

            <th className="p-4">Name</th>
            <th className="p-4">Age</th>
            <th className="p-4">Class</th>
            <th className="p-4">Actions</th>

          </tr>

        </thead>

        <tbody>

          {students.map(student => (

            <tr
              key={student.id}
              className="border-b text-center"
            >

              <td className="p-4">
                {student.name}
              </td>

              <td className="p-4">
                {student.age}
              </td>

              <td className="p-4">
                {student.className}
              </td>

              <td className="p-4 flex justify-center gap-3">

                <button
                  onClick={() => editStudent(student)}
                  className="bg-yellow-400 px-4 py-2 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteStudent(student.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  )
}

export default StudentTable