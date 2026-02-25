let image=document.querySelectorAll(".image")
let msg=document.getElementById("msg")
let us=document.getElementById("userscore")
let com=document.getElementById("compscore")
let compscore=0
let userscore=0

let userid;
let compid;

const win =()=>{
    msg.style.backgroundColor="green"
    msg.textContent=`You win ${userid} beats ${compid}`
    userscore++
    console.log(userscore)
    us.textContent=userscore
}

const loss=()=>{
    msg.style.backgroundColor="red"
    msg.textContent=`You loose ${compid} beats ${userid}`
    compscore++
    console.log(compscore)
    com.textContent=compscore
}
const draw=()=>{
    msg.textContent="Its was a draw"
    msg.style.backgroundColor="black"
}

const checkwin = () =>{
    if(userid===compid){
        console.log("Its a draw")
        draw()
    }
    else if(userid==="rock"){
        if(compid==="paper"){
            console.log("computer wins")
            loss()
        }else{
            console.log("user wins")
            win()
        }
    }
    else if(userid==="paper"){
        if(compid==="rock"){
            console.log("user wins")
            win()
        }else{
            console.log("computer wins")
            loss()
        }
    }
    else{
        if(compid==="rock"){
            console.log("computer wins")
            loss()
        }else{
            console.log("user wins")
            win()
        }
    }
}

const compchoice = () =>{
    const arr=["rock","paper","scissors"]
    const num=Math.floor(Math.random()*3)
    compid=arr[num]
    console.log("Computer choice =",compid)
}

image.forEach((i)=>{
    i.addEventListener("click",()=>{
        userid=i.getAttribute("id")
        console.log("Your choice =",userid)
        compchoice()
        checkwin()
    })
})

