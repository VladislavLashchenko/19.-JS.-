class Animal {
    constructor(name, age, habitat) {
        this.name = name;
        this.age = age;
        this.habitat = habitat;
    }

    hunting() {
        console.log("Зараз дожену здобич");
    }

    growl() {
        console.log("Грррррр");
    }

    info() {
        return `${this.name}, вік: ${this.age}, середовище: ${this.habitat}`;
    }
}

class Tiger extends Animal {
    hunting() {
        console.log("Тигр з'їсть тебе!");
    }

    growl() {
        console.log("Тигр гарчить: Рррр!");
    }
}

class Wolf extends Animal {
    hunting() {
        console.log("Вовк полює зграєю!");
    }

    growl() {
        console.log("Вовк виє: Вууууу!");
    }
}
