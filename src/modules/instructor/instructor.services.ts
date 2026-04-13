import prisma from "src/lib/prisma";


const getAllinstructor = async () =>{
    const Doctors = await prisma.instructor.findMany({
        include:{
            user:true,
            Category:{
                include:{
                    category:true
                }
            }
        }
    })
     return Doctors;
}


//get instructor by id
// update dinstructor by id
// delete instructor by id ***  soft delete need 

export const instructorService = {
    getAllinstructor
}