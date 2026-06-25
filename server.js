const express = require("express");
const fs = require("fs/promises");
const app = express();

app.use(express.json())

app.get("/", (req, res) => {
  res.json("Hello Class");
});

// GET all students
app.get("/students", async (req, res) => {
  try {
    const students = await readStudents();
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: "Error reading students" })
  }
});

// GET a single student by ID
app.get("/students/:id", async (req, res) => {
  try {
    const students = await readStudents();
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id)
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(student)
  } catch (err) {
    res.status(500).json({ message: "Error reading students" })
  }
})

// POST Request - Add a new student
app.post("/students", async (req, res) => {
  try {
    const { name, grade } = req.body;

    if (!name || !grade) {
      return res.status(400).json({ message: "Name and grade are required" })
    }

    const students = await readStudents();

    const newStudent = {
      id: students.length + 1,
      name,
      grade
    }

    students.push(newStudent) // Modify the array -> add the new student. Typically this is a DB Update

    await writeStudents(students) // Write the file -> update the file with the new data

    res.status(201).json(newStudent) // Send the response
  } catch (err) {
    res.status(500).json({ message: "Error reading students" })
  }
})

// PUT - Update a student by ID
app.put("/students/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id); // req.params.id == '1' -> parseInt('1') == 1
    const { name, grade } = req.body;

    if (!name || !grade) {
      return res.status(400).json({ message: "Name and grade are required" })
    }

    const students = await readStudents();

    const studentIndex = students.findIndex(student => student.id === id)

    if (studentIndex === -1) {
      return res.status(404).json({ message: "Student not found" })
    }

    students[studentIndex] = { ...students[studentIndex], name, grade }

    await writeStudents(students)

    res.json(students[studentIndex])
  } catch (err) {
    res.status(500).json({ message: "Error updating student:", err })
  }
})

async function readStudents() {
  const data = await fs.readFile("students.json", "utf8")
  return JSON.parse(data);
}

async function writeStudents(students) {
  await fs.writeFile("students.json", JSON.stringify(students, null, 2))
}

app.listen(3000, () => {
  console.log("server is running on port 3000");
});

///////////// SOCIAL MEDIA ENDPOINTS
// GET /posts -- this views your feed
// GET /posts/:id -- this views a single post
// POST /posts -- this creates a new post
// PUT /users/:id -- this edits your profile
// GET /users?name=alex -- this searches for a user