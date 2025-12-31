const alphabetNotes = {
  A: {
    title: "A",
    text: (name) => `A new beginning often feels like hope taking its first breath.<br>
                     Air, Art, Affection, Adventure and ${name}`
  },
  B: {
    title: "B",
    text: (name) => `Beauty quietly grows where the heart feels safe.<br>
                     Breeze, Bloom, Balance, Brilliance and ${name}`
  },
  C: {
    title: "C",
    text: (name) => `Calm arrives when we stop rushing life.<br>
                     Clouds, Care, Creativity, Courage and ${name}`
  },
  D: {
    title: "D",
    text: (name) => `Dreams feel closer when doubt rests.<br>
                     Dawn, Depth, Delight, Determination and ${name}`
  },
  E: {
    title: "E",
    text: (name) => `Every moment holds meaning if you notice.<br>
                     Earth, Energy, Empathy, Elegance and ${name}`
  },
  F: {
    title: "F",
    text: (name) => `Faith is walking forward without fear.<br>
                     Flowers, Freedom, Friendship, Flow and ${name}`
  },
  G: {
    title: "G",
    text: (name) => `Gratitude makes ordinary days glow.<br>
                     Green fields, Grace, Growth, Gratitude and ${name}`
  },
  H: {
    title: "H",
    text: (name) => `Hope stays even when things feel quiet.<br>
                     Horizon, Harmony, Happiness, Heart and ${name}`
  },
  I: {
    title: "I",
    text: (name) => `Inner peace is the real success.<br>
                     Infinite sky, Innocence, Intuition, Ideas and ${name}`
  },
  J: {
    title: "J",
    text: (name) => `Joy often appears unplanned.<br>
                     Journey, Joy, Justice, Jokes and ${name}`
  },
  K: {
    title: "K",
    text: (name) => `Kindness leaves a mark without noise.<br>
                     Kind winds, Knowledge, Karma, Kindness and ${name}`
  },
  L: {
    title: "L",
    text: (name) => `Love understands before it speaks.<br>
                     Light, Leaves, Laughter, Life and ${name}`
  },
  M: {
    title: "M",
    text: (name) => `Meaning grows when you stay true.<br>
                     Moon, Magic, Mindfulness, Moments and ${name}`
  },
  N: {
    title: "N",
    text: (name) => `New paths open when fear fades.<br>
                     Nature, Nurture, New beginnings and ${name}`
  },
  O: {
    title: "O",
    text: (name) => `Optimism changes how the world feels.<br>
                     Ocean, Openness, Originality, Oxygen and ${name}`
  },
  P: {
    title: "P",
    text: (name) => `Peace begins when you stop forcing.<br>
                     Pathways, Patience, Passion, Positivity and ${name}`
  },
  Q: {
    title: "Q",
    text: (name) => `Quiet moments strengthen the soul.<br>
                     Quiet rain, Quality, Quest and ${name}`
  },
  R: {
    title: "R",
    text: (name) => `Resilience is softness that survives storms.<br>
                     Roots, Rain, Respect, Radiance and ${name}`
  },
  S: {
    title: "S",
    text: (name) => `Stillness teaches what noise cannot.<br>
                     Sky, Sun, Smile, Strength and ${name}`
  },
  T: {
    title: "T",
    text: (name) => `Trust grows slowly but stays strong.<br>
                     Trees, Time, Truth, Togetherness and ${name}`
  },
  U: {
    title: "U",
    text: (name) => `Understanding changes every connection.<br>
                     Universe, Unity, Uniqueness, Uplift and ${name}`
  },
  V: {
    title: "V",
    text: (name) => `Value yourself even in silence.<br>
                     Valleys, Vision, Vitality, Victory and ${name}`
  },
  W: {
    title: "W",
    text: (name) => `Wisdom comes from watching life closely.<br>
                     Wind, Warmth, Wonder, Will and ${name}`
  },
  X: {
    title: "X",
    text: (name) => `X-traordinary beauty lives in simplicity.<br>
                     X-factor moments, X-pressive hearts and ${name}`
  },
  Y: {
    title: "Y",
    text: (name) => `Your presence can be someone’s calm.<br>
                     Young light, Yearning, Yes to life and ${name}`
  },
  Z: {
    title: "Z",
    text: (name) => `Zeal for life keeps the heart alive.<br>
                     Zen moments, Zest, Zero fear and ${name}`
  }
};

function startExperience() {
  const rawName = document.getElementById("nameInput").value.trim();

  if (!rawName) {
    alert("Please enter a name");
    return;
  }

  // Capitalize name properly (multi-word safe)
  const name = rawName
    .split(" ")
    .map(
      word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join(" ");

  const firstLetter = name.charAt(0).toUpperCase();
  const note = alphabetNotes[firstLetter] || {
    title: firstLetter,
    text: (name) => `You bring your own kind of beauty into this world, ${name}.`
  };

  document.getElementById("inputPage").style.display = "none";
  document.getElementById("loader").style.display = "flex";

  setTimeout(() => {
    document.getElementById("yearText").textContent = "2026";
  }, 1000);

  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
    document.getElementById("notePage").style.display = "flex";

    document.getElementById("noteText").innerHTML = `
      <p>Hi, Happy New Year <strong>${name}</strong>,</p>

      <p>Your First letter of your Name : <b>${note.title}</b></p>
      <p>${note.text(name)}</p>
<hr>
      <p>
        As the year turns to 2026, I just want you to know how much you mean to me.
        Thank you for the laughs, the support, and the memories.
      </p>
      <p>
      A new year feels better knowing a friend like you is part of my life.<br>
      Some friendships don’t fade with time, they quietly grow stronger each year.<br>
      2025 gave me many lessons, but friendship with you was the best gift.<br>
      As the calendar changes, the bond we share stays the same.<br>
      A true friend makes every year feel lighter and more meaningful.<br>
      I’m grateful for the moments, the conversations, and the silence we shared.<br>
      Friendship like ours doesn’t need a reason, it just exists.<br>
      The year may end, but the memories we made remain.<br>
      Walking into the new year with you feels reassuring.<br>
      Some people turn ordinary days into memories, you did that for me.<br>
      New year, same trust, deeper understanding.<br>
      Thank you for being a constant in a changing year.<br>
      Friendship is the quiet comfort that carries us forward.<br>
      I hope the new year brings us more smiles and shared moments.<br>
      Here’s to another year of friendship that feels real and lasting.
      </p>

      <p>
        May 2026 bring you happiness, peace, and success ✨ 
      </p>

      <p>
        Thanks,<br>
        Your friend <strong>Raja</strong>
      </p>
    `;
  }, 2000);
}
