import { Recharger } from "../Service/Recharger.js";

let user =  JSON.parse(sessionStorage.getItem("currentuser"));

const montantR = document.body.querySelector("#montantR");
const btnOKR = document.body.querySelector("#okR");

// la partie des carte :

if (user.cartes && user.cartes.length > 0) {
    const tbody = document.querySelector("#cartBody");
    tbody.innerHTML = "";
    user.cartes.forEach(carte => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${carte.id}</td>
            <td>${carte.type}</td>
            <td>${carte.numero}</td>
            <td>${carte.solde}</td>
        `;
        tbody.appendChild(tr);
    });


}
const selectCarte = document.body.querySelector("#choisirCart");
user.cartes.forEach(carte=>{
    const option = document.createElement("option");
    option.innerHTML = `<option>${carte.type}`
    option.value = carte.id;
    selectCarte.appendChild(option);
})
btnOKR.addEventListener("click",()=>{
      const montant = Number(montantR.value);
      const cart = selectCarte.value;
      if(montant === "" || montant<= 0 || cart === ""){
        alert("entrer un montant valide et choisir une carte !");
        return;
      }
      const CartChoisit = user.cartes.find(u=>u.id === cart); 
      if(CartChoisit.solde < montant){
        alert("solde insuffisant !");
      }else{
              //appel a recharger
         Recharger(user , montantR)
         .then(()=>{
           CartChoisit.solde -= montant ;
            user.solde += montant;
            sessionStorage.setItem("currentuser",JSON.stringify(user));
             console.log("le nouveau solde de carte :"+CartChoisit.solde);
            alert("Recharge effectuée avec succès ");
            window.location.href = "dashboard.html";
  })
  .catch();
      }
})



 


