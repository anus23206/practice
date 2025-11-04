import { Account, Client } from "appwrite";
const client= new Client()
.setEndpoint('https://fra.cloud.appwrite.io/v1')
.setProject('68fcbe6800335803e9c3');

const account = new Account(client);
export { account, client };

