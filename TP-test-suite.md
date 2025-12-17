# TP - test suite

## Objectif

Créer un mini framework de test en TypeScript pour Deno, permettant de définir et d'exécuter des suites de tests avec des assertions simples.

```ts
import { describe, test, expect, run } from "./mod.ts";

describe("Arithmetic Operations", () => {
  test("should add two numbers correctly", () => {
    const result = 2 + 3;
    expect(result).toBe(5);
  });

  test("should multiply two numbers correctly", () => {
    const result = 4 * 4;
    expect(result).toBe(16);
  });
});

describe("String Operations", () => {
  test("should concatenate strings", () => {
    const str = "Hello " + "World";
    expect(str).toBe("Hello World");
  });
});

// Run the tests
run();
```

Créer un fichier `mod.ts` qui implémente les fonctions `describe`, `test`, `expect`, et `run` pour gérer les suites de tests et les assertions.
- Définir les types nécessaires pour les suites de tests et les assertions
- Implémenter les fonctions pour enregistrer et exécuter les tests
- Ajouter des commentaires pour la documentation des fonctions
- publier le module en tant que package Deno avec un fichier `deno.json` approprié.
- faire passer la partie score du paquet à 100%
- utiliser le module dans un nouveau projet Deno pour démontrer son fonctionnement.