
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 10,
    waitForConnections: true
});

async function getAllUsers() {
    try {
        const sql = "SELECT * FROM users";
        const [rows] = await db.execute(sql);
        return rows;
    }
    catch(error) {
        console.log("ERROR:", error);
    }
}

async function getUserById(userId) {
    try {
        const sql = "SELECT * FROM users WHERE id=?";
        const [rows] = await db.execute(sql, [userId]);
        return rows[0] || null;
    }
    catch(error) {
        console.log("ERROR:", error);
    }
}

async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM users WHERE email=?";
        const [rows] = await db.execute(sql, [email]);
        return rows[0] || null;
    }
    catch(error) {
        console.log("ERROR:", error);
    }
}

async function createUser(name, email, password, phone, designation, role) {
    try {
        const sql = "INSERT INTO users (name, email, password, phone, designation, role) VALUES (?, ?, ?, ?, ?, ?)";
        const [result] = await db.execute(sql, [
            name, email, password, phone, designation, role
        ]);
        return result.insertId;
    }
    catch(error) {
        console.log("ERROR:", error);
    }
}

async function updateUser(userId, name, phone, designation) {
    try {
        const sql = "UPDATE users SET name=?, phone=?, designation=? WHERE id=?";
        const [result] = await db.execute(sql, [
            name, phone, designation, userId
        ]);
        return result.affectedRows;
    }
    catch(error) {
        console.log("ERROR:", error);
    }
}

async function updateUserStatus(userId, status) {
    try {
        const sql = "UPDATE users SET status=? WHERE id=?";
        const [result] = await db.execute(sql, [status, userId]);
        return result.affectedRows;
    }
    catch(error) {
        console.log("ERROR:", error);
    }
}

async function deleteUserById(userId) {
    try {
        const sql = "DELETE FROM users WHERE id=?";
        const [result] = await db.execute(sql, [userId]);
        return result.affectedRows;
    }
    catch(error) {
        console.log("ERROR:", error);
    }
}

async function main() {
    try {
        const users = await getAllUsers();
        console.log("All Users:", users);

        const userId = 1;
        const user = await getUserById(userId);

        if(user != null)
            console.log("Found User:", user);
        else
            console.log("User Not Found");

        const email = "anjali@gmail.com";
        const userByEmail = await getUserByEmail(email);

        if(userByEmail != null)
            console.log("Found User:", userByEmail);
        else
            console.log("User Not Found");

        const newUser = await createUser(
            "vrush", "vrush@gmail.com", "56789",
            "123345", "manager", "user"
        );
        console.log("Inserted ID:", newUser);

        const updatedUser = await updateUser(
            4, "sandy", "123445667", "customer"
        );
        console.log("Updated User:", updatedUser);

        const updatedStatus = await updateUserStatus(2, "active");
        console.log("Updated Status:", updatedStatus);

        const deletedUser = await deleteUserById(5);
        console.log("Delete Count:", deletedUser);

    }
    catch(error) {
        console.log("ERROR:", error);
    }
    finally {
        await db.end();
    }
}

main();
