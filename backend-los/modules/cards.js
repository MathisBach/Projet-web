class Card {
    // En JavaScript moderne, le '#' rend l'attribut strictement privé
    #name;
    #manaCost;
    #attack;
    #health;

    // Le constructeur
    constructor(name, manaCost, attack, health) {
        this.#name = name;
        this.#manaCost = manaCost;
        this.#attack = attack;
        this.#health = health;
    }

    // Getters
    getName() { return this.#name; }
    getManaCost() { return this.#manaCost; }
    getAttack() { return this.#attack; }
    getHealth() { return this.#health; }

    // Méthode pour subir des dégâts
    takeDamage(amount) {
        this.#health -= amount;
        if (this.#health < 0) {
            this.#health = 0; // On évite les points de vie négatifs
        }
    }
}

// Très important en Node.js : on exporte la classe pour pouvoir l'utiliser ailleurs
module.exports = Card;