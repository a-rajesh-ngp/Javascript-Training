import fs from 'fs/promises';

export default class Contacts {
    async getContacts() {
        try {
            const contactDetails = await fs.readFile('./contactDetails.json'); // returns raw binary data.
            const parsedData = await JSON.parse(contactDetails)
            // console.log(parsedData);
            return parsedData
        }  catch(e) {
            console.log("[Contacts.getContacts] Error: " + e.message);
        }
    }

    async addContact(username, name, phone) {
        try {
            let contacts = await this.getContacts();
                
            let isUserAvailable = false
            for (let i in contacts) {
                // console.log(i)
                if (i===username) {
                    contacts[i].contacts.push({
                        name: name,
                        phone: phone
                    })
                    isUserAvailable = true
                    break;
                }
            }
            if (!isUserAvailable) {
                contacts[username] = {
                    "contacts" : [{
                        name: name,
                        phone: phone
                    }]
                }
            }
            // console.log(contacts)
            const stringifiedData = JSON.stringify(contacts, null, 4)
            await fs.writeFile('./contactDetails.json', stringifiedData)  // creates a new file if name is wrong.
                .then(() => {
                    console.log("Contact saved successfully.")
                    console.log(`Here is the list of your contacts:
                        ${JSON.stringify(contacts[username], null, 4)} `)
                });
                    
                
            
        }  catch(e) {
            console.log(`[Contacts.addContact] Error: ` + e.message);
        }
    }

    async removeContacts(username, name) {
        try {
            let contacts = await this.getContacts();

            if (!contacts[username]) {
                throw new Error("No contacts found for you to remove.");
            }

            const userContacts = contacts[username].contacts;

            const originalLength = userContacts.length;

            contacts[username].contacts = userContacts.filter(
                contact => contact.name !== name
            );

            if (contacts[username].contacts.length === originalLength) {
                throw new Error("Contact not found");
            }

            const stringifiedData = JSON.stringify(contacts, null, 4)
            await fs.writeFile('./contactDetails.json', stringifiedData);
            console.log("Contacts removed successfully");
            // console.log(contacts[username].contacts);
            console.log(`Here is the list of your contacts:
                ${JSON.stringify(contacts[username], null, 4)}
                `)

            

        } catch(e) {
            console.log(`[Contacts.removeContacts] Error: ` + e.message);
        }
    }

    async viewContacts(username) {
        try {
            let contacts = await this.getContacts();

            if (!contacts[username]) {
                throw new Error("No contacts found for you. Please add contact.");
            }

            const userContacts = contacts[username].contacts;

            if (userContacts.length===0) {
                return "No contacts found for you. Please add contact."
            }

            return userContacts;

        } catch(e) {
            console.log(`[Contacts.viewContacts] Error: ` + e.message);
        }
    }
}