const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name);
  },
};

person.sayHello();
person.sayHelloArrow();
// Réponse : Dans la méthode 'sayHello', 'this' fait référence à l'objet 'person',
//  donc 'this.name' renvoie "Sara". Dans la méthode 'sayHelloArrow', 
// 'this' ne fait pas référence à l'objet 'person' mais au contexte global 
// (ou est indéfini en mode strict), donc 'this.name' ne renvoie rien ou 'undefined'.   

