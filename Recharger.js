import { users } from "../Model/data.js";
function checkUserR(user){
    return new Promise((resolve,reject)=>{
        if(user ){
            resolve(user);
        }else{
            reject("user not found");
        }
    })
}
function UpdateSoldeR(user , montantR){
    return new Promise((resolve , reject )=>{
        const m = Number(montantR.value);
        if(m>0){
            user.solde = user.solde + m;  
            resolve("solde updated :)");
        }else{
            reject("invalide montant !!");
        }
    })
}
function addTransactionR(user){
    return new Promise((resolve)=>{
       user.transaction.push({
      date : new Date().toDateString(),
      description:"Recharger valide !",
      type : "+",
      montant : montantR.value
    });
    sessionStorage.setItem("currentuser",JSON.stringify(user));
    resolve(user); 
    });
}


export function Recharger(user ,montantR){
    return checkUserR(user)
    .then((message)=>{
        console.log(message);
        return UpdateSoldeR(user , montantR);
    })
    .then(()=>{
        return addTransactionR(user);
    })
    .catch((message)=>{
        console.log(message);
        
    })
}