async function getRandomJoke() {
  const res = await axios.get("https://official-joke-api.appspot.com/random_joke");
  
  console.log(res.data.setup);
  console.log(res.data.punchline);
}

getRandomJoke();

async function getTenJokes() {
  const res = await axios.get("https://official-joke-api.appspot.com/random_ten");

  res.data.forEach(joke => {
    console.log(joke.setup);
    console.log(joke.punchline);
    console.log("-----");
  });
}

getTenJokes();

async function getProgrammingJokes() {
  const res = await axios.get("https://official-joke-api.appspot.com/jokes/programming/ten");

  res.data.forEach(joke => {
    console.log(joke.setup);
    console.log(joke.punchline);
    console.log("-----");
  });
}

getProgrammingJokes();


async function getFourJokes() {
  const promises = [
    axios.get("https://official-joke-api.appspot.com/random_joke"),
    axios.get("https://official-joke-api.appspot.com/random_joke"),
    axios.get("https://official-joke-api.appspot.com/random_joke"),
    axios.get("https://official-joke-api.appspot.com/random_joke")
  ];

  const results = await Promise.all(promises);

  results.forEach(res => {
    console.log(res.data.setup);
    console.log(res.data.punchline);
    console.log("-----");
  });
}

getFourJokes();



async function getJoke() {
  const res = await axios.get("https://official-joke-api.appspot.com/random_joke");
  return `${res.data.setup} - ${res.data.punchline}`;
}

async function printFiveJokes() {
  for (let i = 0; i < 5; i++) {
    const joke = await getJoke();
    console.log(joke);
  }
}

printFiveJokes();


async function getNewDeck() {
  const res = await axios.get("https://deckofcardsapi.com/api/deck/new/");
  console.log("Deck ID:", res.data.deck_id);
  return res.data.deck_id;
}

async function drawOneCard() {
  const deckId = await getNewDeck();

  const res = await axios.get(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=1`);

  const card = res.data.cards[0];
  console.log(`${card.value} of ${card.suit}`);
}

drawOneCard();


async function drawFiveCards() {
  const deckId = await getNewDeck();

  const res = await axios.get(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=5`);

  res.data.cards.forEach(card => {
    console.log(`${card.value} of ${card.suit}`);
  });
}

drawFiveCards();



async function shuffleAndDraw() {
  const deckId = await getNewDeck();

  await axios.get(`https://deckofcardsapi.com/api/deck/${deckId}/shuffle/`);

  const res = await axios.get(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=2`);

  res.data.cards.forEach(card => {
    console.log(`${card.value} of ${card.suit}`);
  });
}

shuffleAndDraw();



async function dealToPlayers() {
  const deckId = await getNewDeck();

  for (let i = 1; i <= 4; i++) {
    const hand = await drawCards(deckId, 5);

    console.log(`Player ${i}:`);
    hand.forEach(card => {
      console.log(`${card.value} of ${card.suit}`);
    });
    console.log("-----");
  }
}

dealToPlayers();