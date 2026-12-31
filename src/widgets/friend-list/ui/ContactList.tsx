import type { Contact } from "@/entities/friend/model/useContacts";
import { useState } from "react";
import ContactRow from "./ContactRow";

const pageSize = 20;

export default function ContactList({ results }: { results: Contact[] }) {
  const [count, setCount] = useState(pageSize);

  return (
    <>
      <ul>
        {results.slice(0, count).map((person) => (
          <ContactRow key={person.id} person={person} />
        ))}
      </ul>
      {count < results.length && (
        <button
          className="subtle mx-auto mt-3 flex"
          onClick={() => setCount(count + pageSize)}
        >
          Показать ещё
        </button>
      )}
    </>
  );
}
