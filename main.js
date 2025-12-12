import App from "./App.js";
import User from "./User.js";


const App = new App();

// Create users
const alice = new User('a', 'Alice');
const bob = new User('b', 'Bob');
const charlie = new User('c', 'Charlie');

//Add users to the app (this sets user.app = myApp)
App.addUser(alice);
App.addUser(bob);

//Find user method
const foundBob = App.findUser('b');
console.log(`Found user: ${foundBob ? foundBob.name : 'None'}`);


App.deliverMessage('a', 'b', 'Hey Bob, are you there?');

// Example of user.sendMessage
bob.sendMessage('a', 'Yes, I am!');

// Example of a delivery failure (Charlie is not in the app)
App.deliverMessage('a101', 'c303', 'Message for Charlie.');