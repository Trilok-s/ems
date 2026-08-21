import { collection, deleteDoc, getDocs } from "firebase/firestore"
import {db} from "../../../config/firebase-config"
// get the collection reference from DB.....
const employeeCollectionRef = collection(db,"Employees")

// get all the employees
const getEmployees=() => {
    const employeeList = getDocs(employeeCollectionRef);
    return employeeList
}

// this methods is used to get single employee
const getEmployee = (id) => {
    const employeeDoc = doc(db,"Employee",id)
    return employeeDoc;
}

//add employees
const addEmployee = (newEmp) => {
    return addDoc(employeeCollectionRef.newEmp)
}

// update an employee
const updateEmployee = async(id,employeeUpdate)=> {
    try{
        const employeeDoc = doc(db,"Employees",id)
        await updateDoc(employeeDoc,employeeUpdate)
    }
    catch(error){
        console.log("Error updating employee",error)
    }
}

// delete an Employee

const deleteEmployee = (id)=>{
    const employeeDoc = doc(db,"Employees",id)
    return deleteDoc(employeeDoc)
}

const CRUD_OP = {
    getEmployees,
    getEmployee,
    addEmployee,
    updateEmployee,
    deleteEmployee

}
export  default CRUD_OP;