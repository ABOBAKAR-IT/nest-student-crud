import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentService {

    private students = [{id: 1, name: 'John Doe'}, {id: 2, name: 'Jane Smith'}];

    // get
    getAllStudents(): object[] {
        return this.students;
    }


     // get by id
    getStudentById(id: number): object | null {
        let student=this.students.find(student => student.id === id)||null
        if(!student)throw new Error('Student not found');
        return student;
    }
    

    // create student
    createStudent(data:{id:number,name: string, age: number}): object[] {
        // In a real application, you would save the student to the database
        data.id=this.students.length+1
        this.students.push(data)
        return this.students
    }

    
    // update student
    updateStudent(id: number, data:{name:string,age:number}): object {
        // In a real application, you would update the student in the database
        const studentIndex = this.students.findIndex(student=>student.id===id)
        if(studentIndex===-1)throw new Error('Student not found');
        this.students[studentIndex]={id,...data}
        return this.students[studentIndex]
    }

    // patch
    patchStudent(id:number,data:Partial<{id:number,name:string}>): {id: number, name: string} {
        const studentIndex = this.students.findIndex(student=>student.id===id)
        if(studentIndex===-1)throw new Error('Student not found');
        this.students[studentIndex]={...this.students[studentIndex],...data}
        return this.students[studentIndex]
    }
    
    // delete
    deleteStudent(id: number): object[] {
        const studentIndex = this.students.findIndex(student=>student.id===id)
        if(studentIndex===-1)throw new Error('Student not found');
        this.students.splice(studentIndex,1)
        return this.students
    }
}
