import fs from 'fs/promises';
import User from './User.js'
import readline from 'readline/promises';
import Contacts from './Contacts.js';


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


const objUser = new User();
const objContacts = new Contacts();
// const data = await objUser.getUsers(); 
// printed promise pending state if await not used.
// console.log(data); 


// await objUser.createUser("ramkumar", "ram1234");
// await objUser.updateUser("ramkumar", 12345)
// await objUser.deleteUser("ram")

// json file got corrupted, when deleting and creating same user without using await.

async function signUp() {
    try {
        let uname = "";
        let password = "";

        while (!uname || !password) {
            uname = (await rl.question("Enter username: ")).trim();
            password = (await rl.question("Enter password: ")).trim();
            
            if (!uname || !password) {
                console.log("Please enter the username and password.");
            }
        }
        
        return objUser.createUser(uname, password)
            .then(() => {
                console.log('Signed up successfully.')
            })
            .catch(e => {
                onsole.log("[index.signUp] Error: "+ e.message);
            })

    } catch(e) {
        console.log("[index.signUp] Error: "+ e.message);
    }
}

async function signIn() {
    try {
        let uname = "";
        let password = "";

        while (!uname || !password) {
            uname = (await rl.question("Enter username: ")).trim();
            password = (await rl.question("Enter password: ")).trim();
            if (!uname || !password) {
                console.log("Please enter the username and password.");
            }
        }

        return objUser.isValidUser(uname, password)
            .then(isValidUser => {
                if (isValidUser) {
                    return displayContactMenu(uname)
                } else {
                    throw new Error(" Invalid user name or password ");  // err inside .then() wont be handled by try catch block.
                }
            })
            .catch(e => {
                console.log("[index.signIn] Error: "+ e.message);  
            })
            
        
    } catch(e) {
        
    }
}

async function addContact(username) {
    try {
        let name = "";
        let phone = "";
        while(!name || !phone) {
            name = (await rl.question("Enter name: ")).trim();
            phone = (await rl.question("Enter phone number: ")).trim();
            if (!name || !phone) {
                console.log("Please enter the name and phone number.");
            } else if (!/^\d{10}$/.test(phone)) {
                console.log( "Invalid Phone Number");
                phone = "";
            }
        }
            
        await objContacts.addContact(username, name, phone);

    } catch(e) {
        console.log("[index.addContact] Error: "+ e.message);
    }
}

async function removeContact(username) {
    try {
        let name="";
        while(!name) {
            name = (await rl.question("Enter name to remove: ")).trim();
            if (!name) {
                console.log("Please enter the name.")
            }
        }
        
        await objContacts.removeContacts(username, name);

    } catch(e) {
        console.log("[index.removeContact] Error: "+ e.message);
    }
}

async function viewContacts(username) {
    try {
        const contacts = await objContacts.viewContacts(username);
        console.log("Here is the contacts you have added:")
        console.log(contacts);


    } catch(e) {
        console.log("[index.viewContact] Error: "+ e.message);
    }
}


async function displayContactMenu(username) {
    while(1) {
        console.log("=== Contact Menu ===");
        console.log("1. Add Contact \n2. Remove Contact \n3. View Contacts \n4. Logout");
        const input = (await rl.question("Enter 1 for Add Contact, 2 for Remove Contact, 3 for View Contacts and 4 for Logout: ")).trim();
        switch(input) {
            case "1":
                await addContact(username);
                break
            case "2":
                await removeContact(username);
                break
            case "3":
                await viewContacts(username);
                break
            case "4":
                console.log("Logged out successfully.")
                return;
            default:
                console.error("Please enter valid number")

        }
    }
}


async function displayMainMenu() {
    console.log("===Welcome to Contact Management System ===");
    console.log("1. SignUp \n2. SignIn \n3. Exit");
    const input = (await rl.question("Enter 1 for signup, 2 for signin, 3 for exit: ")).trim();
    switch(input) {
        case "1":
            await signUp();
            break
        case "2":
            await signIn();
            break
        case "3":
            console.log('Bye!')
            process.exit(0);
        default:
            console.error("Please enter valid number")

    }
}


async function main() {

    while(1) {
        await displayMainMenu()        
    }
    
    // objContacts.addContact("ram", "randy", 12)
    // objContacts.removeContacts("ram", "randy");
}

main()