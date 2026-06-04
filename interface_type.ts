type TSkills={
    id?:number,//optional
    title:string
}
interface Iperson{
    id:number,
    username:string,
    skills:TSkills[]
}
type Tperson={
    id:number,
    username:string,
    skills:string[]
}
const person:Iperson={
    id:1,
    username:'mahla',
    skills:[
        {
            title:"developer"
        }
    ]
}
type tuser={
    id:number,
    name:string
}
type userDto={
    name?:string
}
type filteruser={
    id?:number,
    name?:string
}
interface Iuser{
    create(data:userDto):void,
    delete(id:number):void,
    read(filter:filteruser):tuser[]
    update(id:number,user:userDto):void
}
class User implements Iuser{
    create(data: userDto): void {
        throw new Error("Method not implemented.")
    }
    delete(id: number): void {
        throw new Error("Method not implemented.")
    }
    read(filter: filteruser): tuser[] {
        throw new Error("Method not implemented.")
    }
    update(id: number, user: userDto): void {
        throw new Error("Method not implemented.")
    }
}