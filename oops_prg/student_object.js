let student;
student=
    {
        name: 'John',
        age: 25,
        study: function ()
        {
            console.log(student.name)
        },
        read: function () {
            console.log("student is readinga book ....>")
        }

    }
console.log(student)

student.read();