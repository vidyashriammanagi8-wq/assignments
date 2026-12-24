const mysql=require('mysql2/promise')
const dotenv=require('dotenv')
dotenv.config()


const db =mysql.createPool({
    host:process.env.DB_HOST,
    port:process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit:10,
    waitForConnections:true,
    allowPublicKeyRetrieval:true
});

async function getAllCourses(){
    try{
        const [rows]=await db.execute("SELECT * FROM courses")
        return rows;
    } catch(error){
        console.log("ERROR:", error)
    }
}



async function getCoursesById(courseid)
{
    try{
        const sql="SELECT * FROM courses WHERE courseid=?"
        const [rows] =await db.execute(sql,[courseid])
        return rows[0] || null 
    }catch(error){
        console.log("ERROR",error)
    }
}


async function createCourse(coursename,description,startDate,endDate,totalPlannedHours)
{
    try{
        const sql="INSERT INTO courses (courseName,description,startDate,endDate,totalPlannedHours) values(?,?,?,?,?)"
        const [result]=await db.execute(sql,[coursename,description,startDate,endDate,totalPlannedHours])
        return result.insertId
    }catch(error){
        console.log("ERROR:",error)
    }
}
async function updateCourse(courseId,courseName,description,startDate,endDate,totalPlannedHours) {
    try {
        const sql = "UPDATE courses SET courseName=?, description=?, startDate=?,endDate=?,totalPlannedHours=? WHERE courseid=?"
        const [result] = await db.execute(sql, [courseName,description,startDate,endDate,totalPlannedHours,courseId])
        return result.affectedRows
    }
    catch(error) {
        console.log("ERROR:", error)
    }
}

async function updateCourseStatus(courseId,status)
{
    try{
        const sql="UPDATE courses SET status=? WHERE courseid=?"
        const [result]= await db.execute(sql,[status,courseId])
        return result.affectedRows
    }catch(error){
        console.log("ERROR:",error)
    }
}
async function deleteCourseById(courseId)
{
    try{
        const sql="DELETE FROM courses WHERE courseid=?"
        const [result] =await db.execute(sql,[courseId])
        return result.affectedRows

    }catch(error){
        console.log("ERROR",error)

    }
}

async function getCoursesBystatus(status)
{
    try{
        const sql="SELECT * FROM courses WHERE status=?"
        const [rows] =await db.execute(sql,[status])
        return rows || null 
    }catch(error){
        console.log("ERROR",error)
    }
}

async function main()
{   
    try{
        const courses= await getAllCourses()
        console.log(courses) 

        const courseid=2
        const courseById=await getCoursesById(courseid)
        console.log(courseById)

        const newCourse=await createCourse("c++","programming language","2008-01-01","2010-01-01",12)
        console.log("insert id:",newCourse)

        const updatedCourse=await updateCourse(2,"Java","java language","2020-02-02","2026-03-03",20)
        console.log("update count:",updatedCourse)

        const updateStatus=await updateCourseStatus(3,"completed")
        console.log("updated status row:",updateStatus)

        const deleteCourse=await deleteCourseById(17)
        console.log("deleted rows:",deleteCourse)

        const courseByStatus=await getCoursesBystatus("active")
        console.log(courseByStatus)

    }catch(error){
        console.log("ERROR:",error)
    }
    
}
main()