let users = [
  {
    name: "suchee sanket",
    pic: "https://images.unsplash.com/photo-1629125972679-3ce2e5567116?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=1000",
    bio: "Silent chaos in a loud world 🌑🖤",
  },
  {
    name: "heyy sanhee",
    pic: "https://images.unsplash.com/photo-1629125882914-e76c19ef2d1a?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=1000",
    bio: "Main character energy 🎬☕",
  },
  {
    name: "keshab behera",
    pic: "https://images.unsplash.com/photo-1618930818691-6d80f0d1fa26?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=1000",
    bio: "Don’t text, just vibe 🪩",
  },
  {
    name: "prachee prateek",
    pic: "https://plus.unsplash.com/premium_photo-1672243483821-5d3855a21809?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=1000",
    bio: "A little chaos, a lot of art 🎨",
  },
  {
    name: "najia tik",
    pic: "https://images.unsplash.com/photo-1710431841620-503e763dc8a4?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=1000",
    bio: "Silent chaos in a loud world ",
  },
  {
    name: "rishabh sahu",
    pic: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=1000",
    bio: "Coffee and code ☕💻",
  },
  {
    name: "neha gupta",
    pic: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=1000",
    bio: "Dream big, stay humble 🌸",
  }
];

function showusers(arr) {
  let cardsdiv = document.querySelector(".cards");
  cardsdiv.innerHTML = "";

  arr.forEach(user => {
    let card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${user.pic}" alt="${user.name}">
      <div class="info">
        <h3>${user.name}</h3>
        <p>${user.bio}</p>
      </div>`;
    cardsdiv.appendChild(card);
  });
}

showusers(users);

let searchinput = document.querySelector(".search");
searchinput.addEventListener("input", function () {
  let text = searchinput.value.toLowerCase();
  let filtered = users.filter(user =>
    user.name.toLowerCase().includes(text)
  );
  showusers(filtered);
});
