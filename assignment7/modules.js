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


async function getAllModules() {
    try {
        const sql = "SELECT * FROM modules";
        const [rows] = await db.execute(sql);
        return rows;
    }
    catch(error) {
        console.log("ERROR:", error);
    }
}

async function getModuleById(moduleId) {
    try {
        const sql = "SELECT * FROM modules WHERE moduleId=?";
        const [rows] = await db.execute(sql, [moduleId]);
        return rows[0] || null;
    }
    catch(error) {
        console.log("ERROR:", error);
    }
}


async function getModulesByCourse(courseId) {
    try {
        const sql = "SELECT * FROM modules WHERE courseId=?";
        const [rows] = await db.execute(sql, [courseId]);
        return rows;
    }
    catch(error) {
        console.log("ERROR:", error);
    }
}

async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const sql = "INSERT INTO modules (courseId, moduleName, description, plannedHours) VALUES (?, ?, ?, ?)";

        const [result] = await db.execute(sql, [courseId,moduleName,description,plannedHours]);

        return result.insertId;
    }
    catch(error) {
        console.log("ERROR:", error);
    }
}

async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const sql = "UPDATE modules SET moduleName=?, description=?, plannedHours=? WHERE moduleId=?" ;

        const [result] = await db.execute(sql, [moduleName,description,plannedHours,moduleId]);

        return result.affectedRows;
    }
    catch(error) {
        console.log("ERROR:", error);
    }
}


async function updateModuleStatus(moduleId, status) {
    try {
        const sql = "UPDATE modules SET status=? WHERE moduleId=?";
        const [result] = await db.execute(sql, [status, moduleId]);
        return result.affectedRows;
    }
    catch(error) {
        console.log("ERROR:", error);
    }
}


async function deleteModule(moduleId) {
    try {
        const sql = "DELETE FROM modules WHERE moduleId=?";
        const [result] = await db.execute(sql, [moduleId]);
        return result.affectedRows;
    }
    catch(error) {
        console.log("ERROR:", error);
    }
}


async function main() {
    try {
        
        const modules = await getAllModules();
        console.log("All Modules:", modules);

        
        const moduleId = 2;
        const module = await getModuleById(moduleId);
        console.log("Module by ID:", module);

        
        const courseId = 1;
        const courseModules = await getModulesByCourse(courseId);
        console.log("Modules by Course:", courseModules);

        
        const newModule = await createModule(1,"Java Basics","Introduction to Java",10);
        console.log("Inserted Module ID:", newModule);

        
        const updatedModule = await updateModule( 2,"Java Advanced","Advanced Java concepts",15);
        console.log("Update count:", updatedModule);

        
        const status = await updateModuleStatus(2, "Completed");
         console.log("Status update count:", status);

        
         const deleted = await deleteModule(2);
        console.log("Delete count:", deleted);

    }
    catch(error) {
        console.log("ERROR:", error);
    }
    finally {
        await db.end();
    }
}

main();