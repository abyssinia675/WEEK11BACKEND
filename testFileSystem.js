const fs = require("fs/promises");

async function testFileSystem(){
    const data = await fs.readFile("books.json", "utf8")
    console.log("RAW DATA")
    console.log(data)

    const books = JSON.parse(data) //string -> JS Array
    console.log("PARSED DATA:")
    console.log(books)

    console.log("AMOUNT OF BOOKS")
    console.log(books.length)

    console.log("RESTRINGIFY")
    const bookString = JSON.stringify(books) // JS Array -> string
    console.log(bookString)
    console.log(bookString.length)
}

testFileSystem()