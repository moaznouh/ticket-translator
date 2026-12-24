// Every ticket here is made up. Edit the words freely, the page reads this file.
// match: whole words that lead typed text to this ticket. The longest one wins.
// weak: vaguer words, used only when nothing in any match list was found.
window.TICKETS = [
  {
    id: 'doesnt-work',
    match: ['doesnt work', 'does not work', 'not working', 'isnt working', 'not loading', 'wont load', 'doesnt load', 'broken'],
    weak: ['broke'],
    client: "it doesn't work",
    manager: "Client is blocked. Can we get this in today?",
    developer: "Works for me. Which page?",
    tester: {
      title: "Something does not work, exact place unknown",
      steps: ["Open the product", "Do the thing", "It does not work"],
      expected: "The thing works.",
      actual: "The thing does not.",
      missing: ["Which page were you on?", "What did you click last?", "What did you see: an error, a blank page, or nothing at all?"]
    }
  },
  {
    id: 'slow',
    match: ['slow', 'slower', 'slowly', 'takes forever', 'too long', 'lagging', 'laggy'],
    weak: ['loading'],
    client: "it's slow",
    manager: "We have a performance crisis.",
    developer: "How slow? It's instant on localhost.",
    tester: {
      title: "A page loads slower than the user expects",
      steps: ["Open the slow page", "Wait", "Keep waiting"],
      expected: "It loads before you think about making tea.",
      actual: "Tea was made.",
      missing: ["Which page is slow?", "Roughly how many seconds?", "Is it slow every time, or only sometimes?"]
    }
  },
  {
    id: 'weird-button',
    match: ['weird', 'strange', 'looks off', 'funny'],
    weak: ['button'],
    client: "the button is weird",
    manager: "Quick UI fix, should be five minutes.",
    developer: "There are 46 buttons.",
    tester: {
      title: "One button looks or behaves differently from what the user expects",
      steps: ["Find the button", "Look at it", "Agree that it is a bit weird"],
      expected: "A button nobody has an opinion about.",
      actual: "An opinion.",
      missing: ["Which button, on which page?", "Does it look wrong or do the wrong thing?", "Can you send a screenshot?"]
    }
  },
  {
    id: 'same-problem',
    match: ['same problem', 'same issue', 'as before', 'still happening'],
    weak: ['again'],
    client: "same problem as before",
    manager: "I thought we closed this?",
    developer: "We closed four of those. Which one?",
    tester: {
      title: "An earlier problem is back, or never left",
      steps: ["Remember the problem from before", "Do what you did then", "See it again"],
      expected: "Closed tickets stay closed.",
      actual: "This one had other plans.",
      missing: ["Which problem from before?", "Did it stop for a while, or never go away?", "Is it exactly the same, or just similar?"]
    }
  },
  {
    id: 'make-it-pop',
    match: ['make it pop', 'it pop', 'to pop', 'more pop', 'more modern', 'wow', 'boring', 'nicer'],
    weak: ['fresh'],
    client: "can you make it pop",
    manager: "They love it. Just a few small tweaks.",
    developer: "I made the shadow bigger.",
    tester: {
      title: "Design request with no pass or fail condition",
      steps: ["Open the page", "Wait for it to pop"],
      expected: "Pop.",
      actual: "Unable to measure pop.",
      missing: ["Which part feels flat to you?", "Is there a page you like that we can look at?", "How will we know when it's done?"]
    }
  },
  {
    id: 'yesterday',
    match: ['yesterday', 'used to work', 'was working', 'last week'],
    weak: ['suddenly'],
    client: "it was working yesterday",
    manager: "What did we change yesterday?",
    developer: "Nothing. Okay, one thing.",
    tester: {
      title: "Something that worked yesterday fails today",
      steps: ["Go back to yesterday", "Confirm it works", "Return to today"],
      expected: "Same as yesterday.",
      actual: "Not the same as yesterday.",
      missing: ["What exactly worked yesterday?", "What happens when you try it now?", "Did anything change for you: browser, device, account?"]
    }
  },
  {
    id: 'urgent',
    match: [],
    weak: ['urgent', 'asap', 'emergency', 'immediately', 'critical'],
    client: "URGENT!!!",
    manager: "Drop everything. I'll find out what it is.",
    developer: "The ticket is empty.",
    tester: {
      title: "Urgent, subject to be confirmed",
      steps: ["Read the ticket", "Scroll down for the rest", "There is no rest"],
      expected: "A description.",
      actual: "Three exclamation marks.",
      missing: ["What happened?", "Is anyone stuck right now, and how many people?", "Is there a way to keep working until it's fixed?"]
    }
  },
  {
    id: 'photo',
    match: ['img', 'see attached'],
    weak: ['jpg', 'jpeg', 'png', 'photo', 'attached', 'screenshot'],
    client: "see attached: IMG_4471.jpg",
    manager: "Screenshot attached, should be clear.",
    developer: "I can see your lunch.",
    tester: {
      title: "Error message visible in a photo, text not readable",
      steps: ["Open the photo", "Zoom in", "Zoom in more", "Give up"],
      expected: "A readable error message.",
      actual: "A reflection of a window.",
      missing: ["What does the message on the screen say?", "Which page is this?", "Can you take a screenshot instead of a photo?"]
    }
  },
  {
    id: 'login',
    match: ['log in', 'login', 'sign in', 'cant get in', 'password', 'locked out'],
    client: "I can't get in",
    manager: "Nobody can log in!",
    developer: "I can log in.",
    tester: {
      title: "One user cannot log in, cause unknown",
      steps: ["Open the login page", "Enter the correct details", "Stay outside"],
      expected: "You get in.",
      actual: "You don't.",
      missing: ["What does it say when you try?", "Is it only you, or other people too?", "Did you change your password recently? (Please don't send it to us.)"]
    }
  },
  {
    id: 'numbers',
    match: ['numbers', 'wrong amount', 'wrong total', 'doesnt add up', 'report is wrong', 'wrong report'],
    weak: ['number', 'total'],
    client: "the numbers are wrong",
    manager: "Please tell me it's not the invoice numbers.",
    developer: "The numbers are right. The question is wrong.",
    tester: {
      title: "A number on screen does not match the number the user expects",
      steps: ["Open the page with the numbers", "Compare them with the right numbers", "Ask where the right numbers came from"],
      expected: "Both numbers are the same.",
      actual: "There is now a spreadsheet involved.",
      missing: ["Which number, on which page?", "What should it be?", "Where does the correct number come from?"]
    }
  },
  {
    id: 'small-change',
    match: ['small change', 'just add', 'can you just'],
    weak: ['quick', 'simple', 'tiny'],
    client: "just a small change, should be quick",
    manager: "I already said yes.",
    developer: "So, a rewrite.",
    tester: {
      title: "Small change, size not confirmed",
      steps: ["Make the small change", "Test the small change", "Test everything the small change touched"],
      expected: "One thing is different.",
      actual: "See the 14 linked tickets.",
      missing: ["What should be different when it's done?", "Who is it for?", "What happens if it waits until next week?"]
    }
  },
  {
    id: 'never-mind',
    match: ['never mind', 'nevermind', 'works now', 'fixed itself'],
    weak: ['ignore'],
    client: "never mind, it works now",
    manager: "Great work, team!",
    developer: "I didn't touch anything.",
    tester: {
      title: "Problem went away by itself, cause unknown",
      steps: ["Do nothing", "Wait", "It works"],
      expected: "Problems leave when somebody fixes them.",
      actual: "It left on its own. It knows the way back.",
      missing: ["What were you doing when it failed?", "About what time was it?", "Did you refresh, log out or switch device?"]
    }
  }
];

// Shown when typed text matches nothing.
window.VAGUE = {
  detected: "Vague",
  manager: "Sounds important. Who's on it?",
  developer: "I read it twice.",
  tester: {
    title: "Not enough information to translate",
    missing: ["Where were you in the product?", "What did you do, step by step?", "What did you expect, and what happened instead?"]
  }
};
