class Message {
    static counter = 0;
    #id;
    #datetime;
    #content;
    #from;
    #to;
    #delivered;
    #read;

    constructor(id, content, fromUser, toUser) {
        this.#id = id;
        this.#datetime = new Date();
        this.#content = content;
        this.#from = fromUser;
        this.#to = toUser;
        this.#delivered = false;
        this.#read = false;
    }

    log() {
        console.log(`------Message Log------`);
        console.log(`ID:        ${this.#id}`);
        console.log(`Time:      ${this.#datetime}`);
        console.log(`From:      ${this.#from.id}`);
        console.log(`To:        ${this.#to.id}`);
        console.log(`Delivered: ${this.#delivered ? 'YES' : 'NO'}`);
        console.log(`Read:      ${this.#read ? 'YES' : 'NO'}`);
        console.log(`Content:   ${this.#content}`);
    }

    markDelivered() {
        this.#delivered = true;
    }

    markRead() {
        this.#read = true;
    }

    // To allow external classes i.e. User to read
    get content() {
        return this.#content;
    }

    get from() {
        return this.#from;
    }

    get to() {
        return this.#to;
    }
}

export default Message;