class User {
    //private attributes
    #id;
    #username;
    #inbox;
    #app;

    constructor(id, username) {
        this.#id = id;
        this.#username = username;
        this.#inbox = [];
        this.#app = null;
    }

    sendMessage(recipientId, content) {
        if(!this.#app) {
            console.log(`User ${this.#username} must be hooked to the app to send message`)
        }
        console.log(`${this.#username} is sending a message to ${recipientId}`)
        // Uses App.js deliverMessage method to send the content
        this.#app.deliverMessage(this.#id, recipientId, content)
    }

    recieveMessage(message) {
        this.#inbox.push(message)
        console.log(`${this.#username} recieved message from ${message.id}`)
    }

    readMessage() {
        const message = this.#inbox.at(index);
        message.markRead();
        message.log();
    }
}

export default User;