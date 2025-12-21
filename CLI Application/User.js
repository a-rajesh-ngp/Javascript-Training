import fs from 'fs/promises';

export default class User {

    async getUsers() {
        try {
            const data = await fs.readFile('./userData.json'); // returns raw binary data.
            // console.log(data);
            const parsedData = await JSON.parse(data)
            // console.log(parsedData);
            return parsedData

        }  catch(e) {
            console.log("[Contacts.getUsers] Error: " + e.message);
        }
        
    }

    async createUser(username, password) {

        try {

            if (!username || !password) {
                throw new Error("Please enter username and password.")
            }

            let data = await this.getUsers();
            
            // console.log(typeof data)
            // let users = data['users']
            // console.log(typeof users)
            data['users'].forEach(ele => {
                if (ele['username']==username) {
                    throw new Error("Username already exist. Give a different one.")
                    
                }
            });

            data['users'].push({
                "username" : username,
                "password" : password
            })
            // console.log(data)

            let stringifiedData = JSON.stringify(data, null, 4)
            const res = await fs.writeFile('./userData.json', stringifiedData)
            // console.log(res); // return undefined.
            console.log("Created new user")
        } catch(e) {
            console.log("[Contacts.createUser] Error: " + e.message);
        }
    }

    async updateUser(username, mobile) {
        try {
            if (!username) {
                throw new Error("Please enter username.")
            }
            if(mobile) {
                let data = await this.getUsers();

                let isUpdated = false
                for (let i of data['users']) {
                    if (i['username']==username) {
                        i['mobile'] = mobile
                        isUpdated = true
                        break
                    }
                }

                if(!isUpdated) {
                    throw new Error("Username not found.")
                }
                
                let stringifiedData = JSON.stringify(data, null, 4);
                await fs.writeFile('./userData.json', stringifiedData);
                console.log("Updated user details")

                
            }
        } catch(e) {
            console.log("[Contacts.updateUser] Error: " + e.message);
        }
    }

    async deleteUser(username) {
        try {
            if (!username) {
                throw new Error("Please enter username.")
            }
            let data = await this.getUsers();


            let index=-1
            for (let [i,value] of data['users'].entries()) {
                if (value['username']==username) {
                    index = i;
                    break
                }
            }

            if(index==-1) {
                    throw new Error("Username not found.")
            }

            data['users'].splice(index, 1);


            let stringifiedData = JSON.stringify(data, null, 4);
            await fs.writeFile('./userData.json', stringifiedData);
            console.log("Deleted a user successfully")


        } catch (e) {
            console.log("[Contacts.deleteUser] Error: " + e.message);
        }
    }


    async isValidUser(username, password) {
        try {

            const users = await this.getUsers();

            for (const user of users['users']) {
                if (user.username === username) {
                    if (user.password === password) {
                        console.log("Signed in successfully.");
                        return true; 
                    } else {
                        return false
                    }
                }
            }
            return false

        } catch(e) {
            console.log("[Contacts.isValidUser] Error: "+ e.message);
        }
    }

}
