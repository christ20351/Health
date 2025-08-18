import { Insertable, Updateable, UpdateObject } from 'kysely';
import { db } from "../db/database"
import { Patient } from '../db/types';


export const AllPatient = async () => {
  const doctors = await db  
    .selectFrom("patients")
    .selectAll("patients")
    .executeTakeFirst()

  return doctors;
}

export const getOnePatient = async (userId: string) => {
  const doctors = await db  
    .selectFrom("patients")
    .selectAll("patients")
    .where("patients.userId" , "=" , userId)
    .executeTakeFirst()

  return doctors;
}

export const createPatient = async (input: Insertable<Patient>) => {
  const patient = await db 
    .insertInto("patients")
    .values(input)
    .returning([
        "patients.id",
        "patients.userId",
        "patients.city",
        "patients.age",
        "patients.birthday",
        "patients.placeOfBirth"
    ]
    )
    .executeTakeFirst()

  return patient;
}

export const updatePatient = async (data: Updateable<Patient> , userId: string) => {
  const doctorUpdate = await db 
    .updateTable("patients")
    .set(data)
    .where("patients.userId", "=" , userId)
    .executeTakeFirst()
}

