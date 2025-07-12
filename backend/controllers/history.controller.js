import UserModel from '../models/user.model.js';
import EventModel from '../models/event.model.js';

export async function getUserEvents(req, res) {
  const userId = req.user.id;

  try {
    const user = await UserModel.findById(userId).lean();

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const registeredEventsRaw = await Promise.all(
      (user.registeredEvents || []).map(async (eventId) => {
        const event = await EventModel.findById(eventId).lean();
        return event ? {
          id: event._id,
          name: event.name,
          date: event.startTime,
          location: event.location,
          description: event.description,
        } : null;
      })
    );
    const registeredEventDetails = registeredEventsRaw.filter(event => event !== null);

    const attendedEventsRaw = await Promise.all(
      (user.attendedEvents || []).map(async (eventId) => {
        const event = await EventModel.findById(eventId).lean();
        return event ? {
          id: event._id,
          name: event.name,
          date: event.startTime,
          location: event.location,
          description: event.description,
        } : null;
      })
    );
    const attendedEventDetails = attendedEventsRaw.filter(event => event !== null);

    res.status(200).json({
      registeredEvents: registeredEventDetails,
      attendedEvents: attendedEventDetails
    });

  } catch (error) {
    console.error("Error in getRegisteredEvents:", error);
    res.status(500).json({ message: 'Server error', error });
  }
}