const users = [{"id":1,"first_name":"Cleopatra","last_name":"Sturgis","email":"csturgis0@example.com","gender":"Female","bank":"National Bank of Greece (Cyprus) Ltd"},
{"id":2,"first_name":"Mora","last_name":"Bumpus","email":"mbumpus1@csmonitor.com","gender":"Female","bank":"RENASANT BANK"},
{"id":3,"first_name":"Brandon","last_name":"Laurie","email":"mbumpus@csmonitor.com","gender":"Male","bank":"FIRST NATIONAL BANK"},
{"id":4,"first_name":"Jan","last_name":"Roscoe","email":"jroscoe3@kickstarter.com","gender":"Male","bank":"FIRST SECURITY BANK"},
{"id":5,"first_name":"Meier","last_name":"Trays","email":"mtrays4@yahoo.co.jp","gender":"Male","bank":"Banque Banorient FRANCE S.A. PARIS - ROMANIAN BRANCH"},
{"id":6,"first_name":"Kelcey","last_name":"de Vaen","email":"kdevaen5@hubpages.com","gender":"Female","bank":"Banque fédérative du crédit mutuel"},
{"id":7,"first_name":"Brose","last_name":"Goschalk","email":"bgoschalk6@blogs.com","gender":"Male","bank":"FIRST BANK"},
{"id":8,"first_name":"Jacinda","last_name":"Matiebe","email":"jmatiebe7@springer.com","gender":"Female","bank":"BRANCH BANKING & TRUST COMPANY"},
{"id":9,"first_name":"Tobye","last_name":"Figg","email":"tfigg8@upenn.edu","gender":"Female","bank":"FIRST FINANCIAL BANK"},
{"id":10,"first_name":"Garrek","last_name":"Krojn","email":"gkrojn9@nih.gov","gender":"Male","bank":"Volksbank im Elbe-Weser-Dreieck eG"}]


// ==============
// Bucles
// ==============


// forEach
// ==============

users.forEach((user)=>{
  console.log(`Usuario: ${user.first_name} ${user.last_name} usa el banco: ${user.bank}`)
  console.log(user.first_name)
  console.log(user.last_name)
})

// map
// ==============

const nombresYapellidos = users.map((user) =>{

  nombreCompleto = `${user.first_name} ${user.last_name}`

  return nombreCompleto

})

console.log(nombresYapellidos)
console.log(users)

// find
// ==============

const mailObjetivo = "mbumpus@csmonitor.com"

const usuarioEncontrado = users.find((user) => {
  return user.id == mailObjetivo
})

const idObjetivo = 5

let resultadoFindCacero = ""

for (let i = 0; i < users.length; i++) {
  userId = users[i].id

  if (userId == idObjetivo) {
    resultadoFindCacero = users[i]
    break
  }
}

console.log(resultadoFindCacero)


// reduce 
// ==============

