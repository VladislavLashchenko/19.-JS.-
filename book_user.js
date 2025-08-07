class Book {
    constructor(id, author, title, year, pages, shelfNumber = null, userId = null) {
        this.id = id;
        this.author = author;
        this.title = title;
        this.year = year;
        this.pages = pages;
        this.shelfNumber = shelfNumber;
        this.userId = userId;
    }

    isVacant() {
        return this.shelfNumber !== null && this.userId === null;
    }

    getRent(userId) {
        if (this.isVacant()) {
            this.shelfNumber = null;
            this.userId = userId;
        } else {
            console.log("Книгу вже видано користувачу.");
        }
    }

    returnBook(shelfNumber) {
        if (this.userId !== null) {
            this.shelfNumber = shelfNumber;
            this.userId = null;
        }
    }

    status() {
        return this.isVacant() ? "У бібліотеці" : "На руках";
    }
}

class User {
    constructor(id, firstName, lastName, address) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.address = address;
    }
}
