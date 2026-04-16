import prisma from "../../config/database.js";

export const createAppointment = async (userId, dateTime) => {
 
  const blocked = await prisma.blockedDate.findFirst({
    where: {
      date: new Date(dateTime),
    },
  });

  if (blocked) {
    throw new Error("Salon ne radi taj dan");
  }

 
  const existing = await prisma.appointment.findFirst({
    where: {
      dateTime: new Date(dateTime),
    },
  });

  if (existing) {
    throw new Error("Termin zauzet");
  }


  const appointment = await prisma.appointment.create({
    data: {
      userId,
      dateTime: new Date(dateTime),
    },
  });

  return appointment;
};