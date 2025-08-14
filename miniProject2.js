let contacts = [
  {
    name: "Maxwell Wright",
    phone: "(0191) 719 6495",
    email: "Curabitur.egestas.nunc@nonummyac.co.uk"
  },
  {
    name: "Raja Villarreal",
    phone: "0866 398 2895",
    email: "posuere.vulputate@sed.com"
  },
  {
    name: "Helen Richards",
    phone: "0800 1111",
    email: "libero@convallis.edu"
  }
];


let action = prompt(
  "What would you like to do?\nType:\n- 'first' to show the first contact\n- 'last' to show the last contact\n- 'new' to add a new contact"
);


if (action === "first") {
  let first = contacts[0];
  alert(`First Contact:\nName: ${first.name}\nPhone: ${first.phone}\nEmail: ${first.email}`);
} else if (action === "last") {
  let last = contacts[contacts.length - 1];
  alert(`Last Contact:\nName: ${last.name}\nPhone: ${last.phone}\nEmail: ${last.email}`);
} else if (action === "new") {
  let name = prompt("Enter the contact's name:");
  let phone = prompt("Enter the contact's phone number:");
  let email = prompt("Enter the contact's email:");
[[]]
  if (name && phone && email) {
    contacts.push({ name, phone, email });
    alert("New contact added successfully!");
  } else {
    alert("Contact not added — all fields are required.");
  }
} else {
  alert("Invalid option. Please reload the page and try again.");
}
