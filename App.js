import User from "./User.js";
import Message from "./Message.js";
// Singleton and Mediator
class App {
    static #instance;
    #users = {};

    constructor() {
        if(App.#instance) {
            throw new Error(`Instance already exists. Use getInstance() instead.`)
        }
        else {
            App.#instance = new App();
        }
    }

    // Only way to get instance
    static getInstance() {
        if (App.#instance) {
            return this.#instance;
        }
        // return instance if already exists
        return App.#instance;
    }

    addUser(user) {
        if(!user.id) {
            throw new Error(`User must have an id.`);
        };
        this.#users[user.id] = user;
        // Set the user's app instance
        // Allows a user to call deliverMessage without knowing about other users.
        user.app = this;
        console.log(`User ID ${user.id} connected to App.`);
    }

    findUser(userId) {
        return this.#users[userId];
    };

    deliverMessage(senderId, recipientId, content) {
        // find the sender and reciever
        const sender = this.findUser(senderId);
        const recipient = this.findUser(recipientId);

        if(!sender) {
            console.log(`Could not find ${senderId}`);
            return;
        }

        if(!recipient) {
            console.log(`Could not find ${recipientId}`);
            return;
        }

        const message = new Message (senderId, recipientId, content);
        recipient.receiveMessage(message);
    };
}

export default new App;