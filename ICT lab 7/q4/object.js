const student = {
    name: "shahwaiz Usmani",
    rollNo:"26k-0676",
    marks:[50, 45, 39],
};

//dot notation
console.log(student.name);

//bracket notation
console.log(student["rollNo"]);

//bracket notation using seprate variable
let key = "rollNo";
console.log(student[key]);

//change marks of 2nd subject
student.marks[1] = 40;
console.log(student.marks[1]);

//add new property
student.grade = 'A';

console.log(student);

student = {
    name: "Ali",
    rollNo:"26k-0675",
    marks:[30, 25, 19],
};
//gives a type error
/* const does not allows reassigning the object to another so gives a type error although you can add or del a property 
of object inside it . However using 'let' or 'var' instead of const you can reassign the object without an error. */


