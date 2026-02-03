import { useState } from "react";

function List() {
  const [people, setPeople] = useState([
    { id: 1, name: "Ivan", age: 20 },
    { id: 2, name: "Maria", age: 22 },
    { id: 3, name: "Alexey", age: 21 },
    { id: 4, name: "Marina", age: 19 },
    { id: 5, name: "Dasha", age: 23 },
    { id: 6, name: "Gleb", age: 24 },
    { id: 7, name: "Dima", age: 18 },
    { id: 8, name: "Grisha", age: 20 },
    { id: 9, name: "Serafim", age: 21 },
  ]);

  const removePerson = (id) => {
    const updatedList = people.filter((person) => person.id !== id);
    setPeople(updatedList);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Guest List ({people.length})</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {people.map((person) => (
          <li
            key={person.id}
            style={{ marginBottom: "10px", borderBottom: "1px dotted #ccc" }}
          >
            <span>
              {person.name} — {person.age} years old{" "}
            </span>
            <button
              onClick={() => removePerson(person.id)}
              style={{
                marginLeft: "10px",
                backgroundColor: "#ff4d4d",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default List;
