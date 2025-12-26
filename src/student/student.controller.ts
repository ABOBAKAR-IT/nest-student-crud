import { Controller, Get, Put, Delete, Post, Param , Body,Patch} from '@nestjs/common';
import { StudentService } from './student.service';

@Controller('student')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}


   @Get(':id')
  getOne(@Param('id') id: string) {
    console.log("get by id")
    return this.studentService.getStudentById(Number(id));
  }

  @Get()
  getAllStudent() {
    console.log("get all students")
    return this.studentService.getAllStudents();
  }

 

  @Post()
  create(@Body() body:{id:number,name:string, age:number}){
    console.log(body)
return this.studentService.createStudent(body)
  }

  @Put(':id')
  update(@Param("id") id:string, @Body() body:{name:string, age:number}){
    return this.studentService.updateStudent(Number(id),body)
  }

  @Patch(':id')
    patch(@Param("id") id:string, @Body() body:Partial<{name:string, age:number}>){
        return this.studentService.patchStudent(Number(id),body)
    }

  @Delete(':id')
  delete(@Param("id") id:string){
    return this.studentService.deleteStudent(Number(id))
  }

}
