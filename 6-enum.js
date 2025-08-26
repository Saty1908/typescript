// const Trainer = 0;
// const Developer = 1;
// const CEO = 2;
// const CFO =3;
var Role;
(function (Role) {
    Role[Role["Trainer"] = 0] = "Trainer";
    Role[Role["Developer"] = 1] = "Developer";
    Role[Role["CEO"] = 2] = "CEO";
    Role[Role["CFO"] = 3] = "CFO";
})(Role || (Role = {}));
var person = {
    name: 'sarsilmaz',
    age: 37,
    hobbies: ['cooking ,sport'],
    role: Role.CFO
};
console.log(person);
// console.log(person.role);
if (person.role === Role.CFO) {
    console.log('Welcome MR.CFO');
}
if (person.role === Role.Developer) {
    console.log('welcome MR.Developer');
}
