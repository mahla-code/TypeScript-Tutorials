//string
let username:string="mahla"
console.log(username);

//number
let num1:number=133309
console.log(num1);

//array
let usernames:string[]=['mahla','mina']
let userages:number[]=[]
userages.push(14,33,27)
let userscores:Array<number>=[]
userscores.push(18)
console.log(usernames,userages,userscores);
//object
let user:object={
    name:"mahla",
    score:18
}
let courses:object=[]
console.log(user,courses);
//boolean
let boolean:boolean=false
let boolean2:boolean= !!0
console.log(boolean,boolean2);
//any
let a:any
let num:number
num=a
//unknown
let b:unknown
let num3:number
//num3=b
num3=b as number
//const-assertion
let numbers=[1,2,3] as const
console.log(numbers);
//never
function infinityLoop(message:string):never{
    while(true){}
}
function infinityError(message:string):never{
   throw new Error(message)
}
//void:no return
function logEror(message:string):void{
    console.error(message);
}
//union
type age=number | string
//tuple
type Tposition=[lat:number,lng:number]
const position:Tposition=[1.738992,1.78261909]
//literal types
type Tstatus="draft"| "sent" |"canceled"
const msgStatus:Tstatus="draft"
//enum
enum messageStatus{
    sent="sent",
    cancel="cancel",
}
const msg:messageStatus=messageStatus.sent
const userInput:messageStatus="sent" as messageStatus
console.log(Object.values(messageStatus).includes("sent" as messageStatus));


