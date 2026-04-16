import { createAppointment } from "./appointment.service.js";
import prisma from "../../config/database.js";

export const create = async (req, res) => {
  try {
    const { dateTime } = req.body;

    const user = await prisma.user.findUnique({
      where: { firebaseId: req.user.uid },
    });

    const appointment = await createAppointment(user.id, dateTime);

    res.json(appointment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};