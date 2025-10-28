function sayHello(name){
    return `Bonjour ${name}`
}

const sayHelloArrow = (name) => {
    return `Bonjour ${name}`
}

console.log(sayHello("Karim"));
console.log(sayHelloArrow("Imane"));
// Réponse : Les deux fonctions accomplissent la même tâche,
//  mais la syntaxe de la fonction fléchée est plus concise.
//   De plus, les fonctions fléchées n'ont pas leur propre contexte 'this',
//    ce qui peut influencer leur comportement dans certains cas.