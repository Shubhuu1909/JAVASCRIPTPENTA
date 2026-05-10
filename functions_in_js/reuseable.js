/*let studentmark = 93;
let studentsmaxmarks = 100;
let studentper = (studentmark/studentsmaxmarks)*100;
let studentgrade;



if (studentper <= 100)
{
    studentgrade ='A'
    console.log(studentgrade)
}
else if (studentper <= 90)
{
    studentgrade ='B'
    console.log(studentgrade)
}
else if (studentper <= 80)
{
    studentgrade ='C'
    console.log(studentgrade)
}
else
{
    studentgrade ='D'
    console.log(studentgrade)
}*/

function stdGrade(studentmark, studentsmaxmarks) {
    let studentper = (studentmark / studentsmaxmarks) * 100;
    let studentgrade;


    if (studentper >= 100) {
        studentgrade = 'A'
        console.log(studentgrade)
    }
    else if (studentper > 90) {
        studentgrade = 'B'
        console.log(studentgrade)
    }
    else if (studentper > 80) {
        studentgrade = 'C'
        console.log(studentgrade)
    }
    else {
        studentgrade = 'D'
        console.log(studentgrade)
    }
    console.log(studentgrade)
}
stdGrade(100,100);

