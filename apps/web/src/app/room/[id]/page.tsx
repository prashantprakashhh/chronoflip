// NO "use client" here
import { use } from "react";
import ClientRoom from "./ClientRoom";

export default function RoomPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);       // ✅ unwrap the Promise
  return <ClientRoom roomId={id} />; // pass the string to the client component
}
