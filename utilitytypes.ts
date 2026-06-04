type person={
    id:number,
    name:string,
    email:string,
    age:number
}
//omit
type updatePerson=Omit<person,"id">
const person1:updatePerson={
    name:"mahla",
    email:"mhla23@gmail.com",
    age:22
}
//partial
type partialPerson=Partial<person>
const person2:partialPerson={
    name:"mahla",
}
//pick
type registerPerson=Pick<person,"name"|"email">
const person3:registerPerson={
    name:"mahla",
    email:"mhla23@gmail.com",
}
//required
type requiredPerson=Required<person>
const person4:requiredPerson={
    id:2,
    name:"mahla",
    email:"mhla23@gmail.com",
    age:22
}
//read only
type readOnlyPerson=Readonly<person>
const person5:readOnlyPerson={
    id:2,
    name:"mahla",
    email:"mhla23@gmail.com",
    age:22
}

