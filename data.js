// Everything the world shows. Change words, links and islands here.
export const LINKEDIN = 'https://www.linkedin.com/in/skillaaditya'
export const EMAIL = 'Aaditya@yantraiot.com'
export const LAB_EMAIL = 'Aaditya@Bioniclab.si'
const gh = n => 'https://github.com/Aaditya-Shah/' + n
const chat = { label: 'Chat to get it', href: LINKEDIN, main: true }
const open = href => ({ label: 'Open it', href, main: true })
const code = n => ({ label: 'See the code', href: gh(n) })

export const CONTACT = [
  { label: 'Chat on LinkedIn', href: LINKEDIN, main: true },
  { label: 'Email me', href: 'mailto:' + EMAIL },
  { label: 'GitHub', href: 'https://github.com/Aaditya-Shah' },
  { label: 'YouTube', href: 'https://youtube.com/Gamingkaraaj' },
  { label: 'Medium', href: 'https://medium.com/@skillaaditya' },
]

export const ISLANDS = [
  { years: '2009 – 2012', short: '09–12', title: 'Player one', line: 'A very small kid, a computer and a box full of game CDs.',
    sky: ['#3c6fd1', '#ffd9a0', '#fff1c9'], ground: ['#8fce6b', '#6fb257', '#a9805b'], accent: '#ffc857', tree: 'round', air: 'dust', r: 30, root: 0,
    things: [
      { model: 'retro', name: 'Always at the computer', when: 'As long as I can remember', text: 'I have been at a computer for as long as I can remember. Most of the time I was playing Mario and Alien Shooter.' },
      { model: 'cds', name: 'One CD, many games', when: '2009 to 2012', text: 'Back then one CD came with a whole pack of games. Mickey Mouse, Spider-Man, one more level, then the next CD.' },
      { model: 'gamepad', name: 'My first GTA', when: '2009 to 2012', text: 'San Andreas, played with a controller. It was my first GTA. GTA 4 and GTA 5 came later, and I love them all.' } ] },
  { years: '2014 – 2015', short: '14–15', title: 'The spark', line: 'A home router, a home lab and a lot of questions.',
    sky: ['#2b5aa8', '#ffc7a8', '#fff0d0'], ground: ['#b7d36a', '#8fb04f', '#8d6b50'], accent: '#ff9f43', tree: 'round', air: 'firefly', r: 30, root: 5,
    things: [
      { model: 'router', name: 'The first hack', when: '2014', text: 'Around second grade I found the admin page of our home router, and then the command line. I wanted to know how everything worked.' },
      { model: 'flask', name: 'The home lab', when: 'Class two and three', text: 'Mr. Indian Hacker on YouTube inspired us. We did real experiments, took electronics apart and built things like a Tesla coil.' },
      { model: 'coin', name: 'Seeing Bitcoin early', when: '2014', text: 'I read about Bitcoin in second grade and told my family to buy some. I was the kid talking about digital money.' } ] },
  { years: '2015 – 2017', short: '15–17', title: 'Hello, internet', line: 'If there are pages and games out there, I can change them too.',
    sky: ['#2f7fc4', '#bfe8ff', '#f4fff2'], ground: ['#a5d86a', '#7fbb4f', '#8a6f52'], accent: '#ff9ec4', tree: 'blossom', air: 'dust', r: 28, root: 2,
    things: [
      { model: 'tags', name: 'My first web pages', when: '2015', text: 'In third grade I made my first tiny web pages. I never really stopped.' },
      { model: 'castle', name: 'My first game hack', when: 'Class three', text: 'Mini Militia was the first game I changed all by myself, with GameGuardian. Then came private servers for Clash of Clans.' },
      { model: 'tv', name: 'Making videos', when: 'As a kid', text: 'I started many YouTube channels. One day I want to launch one called Visionary Minds.', links: [{ label: 'Open YouTube', href: 'https://youtube.com/Gamingkaraaj', main: true }] } ] },
  { years: '2017 – 2018', short: '17–18', title: 'My own apps', line: 'Ten years old, and already asking how apps make money.',
    sky: ['#0f6e8c', '#ffe08a', '#fff6d6'], ground: ['#f0cf7a', '#d9ae55', '#8c6a4a'], accent: '#4fdcc6', tree: 'palm', air: 'dust', r: 28, root: 4,
    things: [
      { model: 'phone', name: 'My own apps', when: '2017', text: 'I built phone apps with MIT App Inventor and Kodular, by putting blocks together, and tried to earn with them. It taught me how the app business really works.' },
      { model: 'globe', name: 'How does the internet earn?', when: 'At ten years old', text: 'I tried ads, macros and VPNs to see how money moves online, and where the weak spots are.' } ] },
  { years: '2018 – 2019', short: '18–19', title: 'The arena', line: 'One game, six years and a lot of new friends.',
    sky: ['#3a1f7a', '#ff8a7a', '#ffc6a0'], ground: ['#e2945f', '#c8743f', '#7d4a4a'], accent: '#ff7a66', tree: 'cactus', air: 'ember', r: 30, root: 3, race: true,
    things: [
      { model: 'trophy', name: 'Free Fire', when: 'My account is from 2018', text: 'It ate about six precious years. But on PC I was very hard to beat, and the game gave me meetups, friends and my first connections. Fly through the first gold ring here to start a race.' },
      { model: 'boom', name: 'The day we stopped', when: 'Class six, Dashain holiday', text: 'One home experiment blew up and I got burned. We quit that kind of experiment and closed the channel. I still love to experiment, but safely.' } ] },
  { years: '2019 – 2020', short: '19–20', title: 'Bending the rules', line: 'Playing games was fun. Changing them was better.',
    sky: ['#1f1b4d', '#7a5cff', '#ffb3d9'], ground: ['#6a78d8', '#515cb8', '#373a72'], accent: '#a593ff', tree: 'crystal', air: 'firefly', r: 27, root: 1,
    things: [
      { model: 'robot', name: 'Scripts and mods', when: '2019', text: 'Lua, GameGuardian, Cheat Engine and macros. I changed games, let scripts do the boring parts and learned how software can be bent.' },
      { model: 'cubes', name: 'Worlds made of blocks', when: 'In between', text: 'Minecraft and Roblox. Build it, break it, build it bigger. That is still how I make things today.' } ] },
  { years: '2020 – 2021', short: '20–21', title: 'Joining the builders', line: 'The day I opened a GitHub account.',
    sky: ['#175f86', '#a8f0d2', '#eafff0'], ground: ['#5cc98a', '#3fa56f', '#5b6f7a'], accent: '#4fdcc6', tree: 'pine', air: 'firefly', r: 27, root: 5,
    things: [
      { model: 'branch', name: 'Hello, GitHub', when: '24 September 2020', text: 'The day I joined GitHub. Today there are 85 repositories in my account, public and private.', links: [{ label: 'Open my GitHub', href: 'https://github.com/Aaditya-Shah', main: true }] } ] },
  { years: '2021 – 2022', short: '21–22', title: 'The storm', line: 'School got heavy. I kept the light on.',
    sky: ['#1b2440', '#54678c', '#8ea2c4'], ground: ['#5f7f86', '#48656f', '#3d4557'], accent: '#8fb4ff', tree: 'pine', air: 'rain', r: 26, root: 9,
    things: [ { model: 'lighthouse', name: 'Keeping the light on', when: '2021 to 2022', text: 'High school was hard and motivation was low. Good friends helped, and I learned to keep going when nothing works yet.' } ] },
  { years: '2022 – 2023', short: '22–23', title: 'The comeback', line: 'I built a machine that draws, and got my drive back.',
    sky: ['#4a74d8', '#ffc1d6', '#fff0f4'], ground: ['#9fdc8c', '#78bd77', '#8a6f86'], accent: '#ff9ec4', tree: 'blossom', air: 'petal', r: 27, root: 7,
    things: [ { model: 'cap', name: 'Back on my feet', when: '2023', text: 'I passed what I was afraid of. That changed what I believed I could do.' },
      { model: 'plotter', name: 'Nexpaint', when: '2023', text: 'A drawing machine I built together with others, with 3D printed parts. It took more than 30 rounds of tuning until it drew with a precision of 0.01 mm.' } ] },
  { years: '2023 – 2024', short: '23–24', title: 'New friends, new fire', line: 'A new circle brought me back to building.',
    sky: ['#2b56b8', '#a7dcff', '#ffffff'], ground: ['#f2f7ff', '#cfe0f5', '#7387a8'], accent: '#62a8ff', tree: 'snow', air: 'snow', r: 26, root: 2,
    things: [ { model: 'laptop', name: 'Building again', when: '2024', text: 'New class, new friends, and one hacker who showed me what is possible. Then AI arrived, and suddenly my ideas had a crew.' },
      { model: 'plane', name: 'A bot that never sleeps', when: 'Side project', text: 'A Telegram bot that looks up products and answers people at any hour of the day.', links: [code('Amazon-Telegram-Affiliate')] } ] },
  { years: '2024 – 2025', short: '24–25', title: 'Lift-off', line: 'From trying things to shipping things.',
    sky: ['#6a2fb8', '#ff9f6b', '#ffe1a8'], ground: ['#d9b56a', '#bd9350', '#80566b'], accent: '#ffc857', tree: 'palm', air: 'ember', r: 30, root: 4,
    things: [
      { model: 'home', name: 'YantraIoT', when: 'Co-founder', text: 'I am co-founder of YantraIoT, where we make homes smart in Nepal. The code is private, so ask me about it.', links: [{ label: 'Ask me', href: LINKEDIN, main: true }] },
      { model: 'crowd', name: 'The day we went viral', when: 'With YantraIoT', text: 'One local event sent millions of requests to our server, until it gave up. I pointed the crowd to our channel, and it grew into a community of more than 14,000 people.' },
      { model: 'book', name: 'Hack Club learning site', when: 'September 2025', text: 'Pragati Sikshya, a learning platform with many small apps. It reached the top 10 of the Hack Club teen hackathon.', img: 'hackclub', links: [code('Pragati_Sikshya')] } ] },
  { years: '2025 – 2026', short: '25–26', title: 'Space and security', line: 'NASA data by day, breaking AI by night.',
    sky: ['#070b24', '#31357f', '#6a5cd6'], ground: ['#6b6fc4', '#4d4f9c', '#2f2f66'], accent: '#5cff8f', tree: 'crystal', air: 'star', r: 34, root: 0,
    things: [
      { model: 'shield', name: 'NexHunter Algorithm', when: 'Since November 2025', text: 'My AI platform for ethical hacking. It uses many AI models for reconnaissance and learning, only with permission.', img: 'nexhunter', links: [open('https://algorithm.yantraiot.com/'), code('NexHunter_Algorithm')] },
      { model: 'satellite', name: 'GreenWatch', when: 'NASA Space Apps, October 2025', text: 'I led the team. In 48 hours we made a site that watches plants from space with NASA data and AI, and became a Global Nominee.', img: 'greenwatch', links: [code('Nasa_BioBoomWatch')] },
      { model: 'brain', name: 'Breaking AI safely', when: 'Since 2025', text: 'I look for sentences that trick big AI models into breaking their own rules. I found such weak spots in Google’s AI and reported them.' },
      { model: 'flag', name: 'Capture the flag', when: 'November 2025', text: 'I took part in Chaitanya CTF 2025, a contest where you break into practice systems to find hidden flags.' },
      { model: 'ballot', name: 'Nepal Votes 2025', when: 'Concept', text: 'What could election night look like on your phone? A demo with voting screens and live charts. It is an idea to try, not a real voting system.' },
      { model: 'bubble', name: 'WhatsApp AI bridge', when: 'June 2026', text: 'Answers your chats with an AI model that runs on your own computer. Nothing goes to the cloud.', links: [code('Whatsapp-Lmstudio-Local-Ai-Bridge')] } ] },
  { years: '2026 – 2027', short: '26–27', title: 'Building everything', line: 'If I can imagine it, I try to build it.',
    sky: ['#1677c9', '#8ff0e0', '#fffbd6'], ground: ['#63d47e', '#3fb068', '#8b6a52'], accent: '#ff7a66', tree: 'palm', air: 'firefly', r: 50, root: 7,
    things: [
      { model: 'browser', name: 'Aster', when: 'December 2026', text: 'A light desktop browser in Rust, with vertical tabs, tracker blocking and tabs that go to sleep.', img: 'aster', links: [{ ...code('stealth-rust-agentic-browser-astra'), main: true }] },
      { model: 'monitors', name: 'RemoteRust', when: 'December 2026', text: 'Remote desktop, SSH, files and one shared mouse for every computer you own. No account needed.', img: 'remoterust', links: [{ label: 'Download', href: gh('remoterust/releases/latest'), main: true }, code('remoterust')] },
      { model: 'chart', name: 'TerraTrace', when: 'NASA Space Apps 2026', text: 'Pick a place. It tests NASA’s record and tells you if the climate there is really changing.', img: 'terratrace', links: [open('https://terratrace.yantraiot.com'), code('terratrace')] },
      { model: 'globe', name: 'EarthScope GodView', when: 'November 2026', text: 'Click anywhere on the globe for weather, air, soil, hazards and crop prices.', img: 'earthscope', links: [open('https://earthscope.yantraiot.com'), code('earthscope-godview')] },
      // hidden: { model: 'camera', name: 'Rust Animate', when: 'Private', text: 'Type an idea and get a finished video, with characters, voices, music and effects.', img: 'animate', links: [chat] },
      { model: 'board', name: 'RustSimulators', when: 'Private', text: 'Build and run Arduino circuits on your computer, without buying any hardware.', img: 'simulators', links: [chat] },
      { model: 'blocks', name: 'Roblox worlds', when: 'Private', text: 'I am building an original Roblox world with arenas, farms, races and pets.', links: [{ label: 'Ask about it', href: LINKEDIN, main: true }] },
      { model: 'radio', name: 'Khabri', when: 'August 2026', text: 'Searches the live web and reads you a short briefing in ten Indian languages or English.', links: [open('https://khabri-six.vercel.app/'), code('Khabri')] },
      { model: 'wrench', name: 'RepairPulse', when: 'October 2026, team NexHunter', text: 'Brings customers, repairers and couriers together, and checks its own AI predictions.', links: [code('repairpulse')] },
      { model: 'car', name: 'Car counter', when: 'Experiment', text: 'A Raspberry Pi with two sensors that notices every passing car, blinks and keeps count.' },
      { model: 'remote', name: 'Bluetooth Control Suite', when: 'October 2026', text: 'Control one Windows laptop from another over Bluetooth, without Wi-Fi.', links: [code('bluetooth-control-suite')] } ] },
  { years: 'How I build', short: 'Build', title: 'How I build', line: 'I bring the idea. AI is my crew.',
    sky: ['#2a1c6b', '#ff7fa3', '#ffd6a0'], ground: ['#7f6bd6', '#6350b8', '#3f2f7a'], accent: '#ffc857', tree: 'crystal', air: 'firefly', r: 33, root: 4,
    things: [
      { model: 'machine', name: 'The idea machine', when: 'Your turn', text: 'Tell my little crew what to build and watch them put it together.', center: true, build: true },
      { model: 'crew', name: 'My crew', when: 'Every day', text: 'I dream it, I decide how it must look and feel, and I direct a crew of AI helpers. They build, I test, we break it and we build it again. That is how I can take on almost anything I can imagine.' },
      { model: 'people', name: 'My people', when: 'Always growing', text: 'Nobody goes far alone. I learn from and work with bug hunters credited by NASA, MIT and Google, senior engineers at Microsoft, Y Combinator founders and maths olympiad gold medalists.', links: [{ label: 'Connect on LinkedIn', href: LINKEDIN, main: true }] },
      { model: 'steps', name: 'From wild idea to real thing', when: 'The recipe', text: 'Dream it. Describe it so well that a machine understands. Try it. Break it. Say what is wrong. Repeat until it feels like magic. This whole world was made that way.' },
      { model: 'coil', name: 'Never stop experimenting', when: 'Since always', text: 'I take toys apart, build small Tesla coils and try things that sometimes go bang. Nikola Tesla is my hero.' } ] },
  { years: 'BionicLab.si', short: 'Lab', title: 'BionicLab.si', line: 'My lab name for what comes after 2027.',
    sky: ['#02040f', '#06314a', '#0fd3ff'], ground: ['#35608f', '#274a73', '#182b48'], accent: '#22d9ff', tree: 'crystal', air: 'star', r: 32, root: 10, lab: true,
    things: [
      { model: 'arm', name: 'BionicLab.si', when: 'Founder and owner of the domain', text: 'A name for bionics, AI and people who want to go further. The domain is mine and can be leased.', img: 'bioniclab', search: true, links: [open('https://bioniclab.si'), { label: 'Make an offer', href: 'mailto:' + LAB_EMAIL + '?subject=BionicLab.si' }] },
      { model: 'rocket', name: 'What comes next', when: '2027 and beyond', text: 'Open tools that let anyone design hardware, robots that help, AI products people love, and films from pure imagination. And one day, a time machine.', img: 'logo' },
      { model: 'helix', name: 'Work with me', when: 'Now', text: 'Got a wild idea in AI, security, hardware or games? Tell me. I will probably want to build it.', links: CONTACT } ] },
  { years: 'My journeys', short: 'Trips', title: 'My journeys', line: 'Life away from the screen.',
    sky: ['#2a6fb8', '#ffb48a', '#ffeccb'], ground: ['#7fcf8a', '#5bb06c', '#7a6655'], accent: '#ff9f43', tree: 'pine', air: 'petal', r: 36, root: 0,
    things: [
      { model: 'heli', name: 'My first helicopter', when: 'Vaishno Devi', text: 'The first time I ever sat in a helicopter was at Vaishno Devi.' },
      { model: 'peaks', name: 'Jammu and Kashmir', when: 'Up in the north', text: 'I also travelled through Jammu and Kashmir, up in the mountains.' },
      { model: 'dome', name: 'Delhi and Agra', when: 'City days', text: 'I visited Delhi and Agra too, two cities full of history.' },
      { model: 'tea', name: 'Darjeeling and Gangtok', when: '2022', text: 'A trip into the hills: Darjeeling, Gangtok and all the way to the border of Bhutan.' },
      { model: 'lamps', name: 'Prayagraj and Ayodhya', when: 'Kumbh Mela', text: 'The Kumbh Mela is one of the biggest gatherings of people on Earth. I was in Prayagraj at that time, and in Ayodhya too.' },
      { model: 'jet', name: 'My first flight', when: 'On the way to Bengaluru', text: 'I came to Bengaluru to study, and it was my first time in a plane.' },
      { model: 'train', name: 'The train home', when: 'First semester holiday', text: 'I had been on trains before, but never with my friends. Not everything went to plan, and we still had a lot of fun. From now on I prefer the plane.' } ] },
]
export const SECRET = 'TIMETRAVELER'
// what the Watch button shows, in this order
export const FILM = ['Always at the computer', 'My first GTA', 'The first hack', 'The home lab', 'My first game hack', 'My own apps', 'Free Fire', 'The day we stopped', 'Worlds made of blocks', 'Hello, GitHub', 'Keeping the light on', 'Back on my feet', 'Nexpaint', 'Building again', 'The day we went viral', 'NexHunter Algorithm', 'GreenWatch', 'RemoteRust', 'EarthScope GodView', 'Khabri', 'My first helicopter', 'The train home', 'My crew', 'My people', 'The idea machine', 'What comes next']
