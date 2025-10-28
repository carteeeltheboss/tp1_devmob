function testScope() {
  if (true) {
    var a = "var visible partout";
    let b = "let visible ici seulement";
  }
  console.log(a);
  console.log(b); // Pourquoi erreur ?
  // Réponse : La variable 'b' est déclarée avec 'let',
  //  ce qui la rend accessible uniquement dans le bloc où elle a été définie 
  // (le bloc 'if' dans ce cas). En dehors de ce bloc, 'b' n'existe pas,
  //  d'où l'erreur lors de la tentative d'accès à cette variable.
}
testScope();
