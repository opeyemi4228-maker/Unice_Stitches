import { Inngest } from "inngest";
import connectDB from "./db";
import User from "@/models/User";

export const inngest = new Inngest({ id: "unicestitches-next" });

const toUserData = ({ id, first_name, last_name, email_addresses, image_url }) => ({
  _id: id,
  email: email_addresses?.[0]?.email_address || "",
  name: `${first_name || ""} ${last_name || ""}`.trim(),
  imageUrl: image_url || "",
});

export const syncUserCreation = inngest.createFunction(
  { id: "sync-user-from-clerk", triggers: [{ event: "clerk/user.created" }] },
  async ({ event }) => {
    const data = toUserData(event.data);
    await connectDB();
    await User.findByIdAndUpdate(data._id, data, { upsert: true, setDefaultsOnInsert: true });
  }
);

export const syncUserUpdate = inngest.createFunction(
  { id: "sync-user-update-from-clerk", triggers: [{ event: "clerk/user.updated" }] },
  async ({ event }) => {
    const data = toUserData(event.data);
    await connectDB();
    await User.findByIdAndUpdate(data._id, data, { upsert: true, setDefaultsOnInsert: true });
  }
);

export const syncUserDeletion = inngest.createFunction(
  { id: "delete-user-with-clerk", triggers: [{ event: "clerk/user.deleted" }] },
  async ({ event }) => {
    await connectDB();
    await User.findByIdAndDelete(event.data.id);
  }
);
