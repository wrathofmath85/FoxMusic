// ─────────────────────────────────────────────────────────────
// THIS IS THE ONLY FILE YOU NEED TO EDIT.
// To add a song, copy one whole { ... }, block and change it.
// Songs appear in this order. A song stays off the site until it has
// audio (or a Suno link). Anything else left empty is just hidden.
// Keep the backticks ` ` around inspiration and lyrics: they allow line breaks.
// In lyrics, lines in [brackets] become small headings.
// ─────────────────────────────────────────────────────────────

const SONGS = [
  {
    title: "Make It Weird",
    genre: "Rock",
    audio: "",
    cover: "",
    suno: "",
    inspiration: `
Make It Weird is a celebration of individuality and a rebellion against the fear of being judged. It explores how often we sacrifice joy, spontaneity, and authentic self-expression in an effort to fit in.

The creative vision was to disguise a meaningful life lesson inside an unapologetically fun, chaotic, and energetic rock anthem. Playful lyrical imagery, explosive percussion, bright guitars, brass accents, and communal crowd chants create the atmosphere of a live festival performance, inviting listeners to participate rather than simply listen.

The emotional turning point comes when the song shifts from humorous examples of unconventional behavior to a reflection on growing older and the opportunities we might regret not taking. That contrast gives the celebration a deeper purpose.

Through human creative direction and generative AI collaboration, the goal was to create a song that makes people laugh, sing, dance, and ultimately reconsider what is holding them back.

Life is too short for ordinary. Make it weird.
`,
    lyrics: ``
  },
  {
    title: "Bad Idea",
    genre: "Dark pop",
    audio: "",
    cover: "",
    suno: "",
    inspiration: `
Bad Idea explores the irresistible attraction of something we know we should resist, told from the unconventional perspective of temptation itself.

Rather than portraying the internal struggle of someone making a questionable decision, the song personifies that decision as a seductive, self-aware narrator who understands exactly why the listener keeps returning.

The central hook, “I’m a bad idea, but I’m your favorite one,” captures the contradiction between desire and judgment. Religious imagery, moral hypocrisy, and recurring moments of surrender reinforce the tension between what people believe they should want and what they actually desire.

The songwriting was developed to balance theatrical storytelling with an accessible, memorable pop chorus. Dark production, intimate verses, dramatic percussion, and gospel-inspired choral elements reinforce the lyrical conflict, creating an atmosphere that feels both seductive and unsettling.

Through human creative direction and generative AI collaboration, the goal was to transform a familiar theme of forbidden attraction into a distinctive, character-driven pop song that invites listeners to embrace the contradiction, even when they know better.
`,
    lyrics: ``
  },
  {
    title: "Get Off My Lawn",
    genre: "Pop-punk, comedy",
    audio: "",
    cover: "",
    suno: "",
    inspiration: `
Get Off My Lawn is a humorous exploration of the inevitable moment when we realize we have become the older generation we once made fun of.

The song follows a narrator struggling to decipher the increasingly bewildering slang of younger generations. Everyday misunderstandings, absurd terminology, and exaggerated frustration build toward the familiar declaration, “Damn kids, get off my lawn!”

Rather than simply mocking younger generations, the song turns the joke back on the narrator. A nostalgic bridge revisits the equally ridiculous slang of his own youth, exposing the hypocrisy and universal absurdity of generational differences.

The musical direction deliberately draws inspiration from early 2000s pop-punk, creating an additional layer of comedy by pairing contemporary youth slang with the nostalgic sound of the narrator’s generation. Energetic guitars, sarcastic vocal delivery, gang shouts, and an infectious singalong chorus transform the generational disconnect into a communal celebration.

Through human creative direction and generative AI collaboration, the goal was to create a comedic performance that resonates across generations, reminding listeners that getting older is inevitable, but taking ourselves too seriously is entirely optional.
`,
    lyrics: ``
  },
  {
    title: "Betrayed",
    genre: "Cinematic pop",
    audio: "",
    cover: "",
    suno: "",
    inspiration: `
Betrayed explores the emotional consequences of discovering that someone you trusted made a deliberate choice to break that trust. Inspired by a personal experience, the song deliberately leaves the circumstances ambiguous, allowing listeners to connect the narrative to their own experiences of disappointment, rejection, and betrayal.

The creative vision was to transform a seemingly ordinary interpersonal conflict into a cinematic and emotionally immersive pop anthem. The lyrics distinguish between an innocent mistake and a conscious decision, culminating in the central declaration, “You made a choice—and I got betrayed.”

The performance is designed around emotional contrast. Haunting atmospheric textures and restrained vocals communicate vulnerability and disbelief, while explosive percussion, powerful vocal delivery, and layered harmonies express anger and confrontation.

The bridge marks a transition from questioning another person’s actions to reclaiming personal strength. The final chorus transforms the emotional intensity of betrayal into a declaration of resilience and self-worth.

Through human creative direction and generative AI collaboration, the goal was to create a performance that makes the listener feel the progression from vulnerability to anger and, ultimately, empowerment.
`,
    lyrics: ``
  },
  {
    title: "Thunder",
    genre: "Stadium anthem",
    audio: "",
    cover: "",
    suno: "",
    inspiration: ``,
    lyrics: ``
  },
  {
    title: "Who I’m Meant to Be",
    genre: "Pop anthem",
    audio: "",
    cover: "",
    suno: "",
    inspiration: `
Who I’m Meant to Be explores the journey from insecurity and self-doubt to confidence, authenticity, and self-acceptance. The song reflects the emotional experience of hiding parts of ourselves out of fear of judgment and ultimately discovering the freedom that comes from embracing who we are.

The central imagery of turning up the lights symbolizes the transition from hiding in the shadows to becoming visible without apology. The recurring declaration, “This is who I’m meant to be,” transforms that realization into an empowering musical statement.

The performance was designed to mirror this emotional transformation. Reflective verses communicate vulnerability, while soaring vocals, energetic percussion, and expansive choruses express growing confidence and liberation.

A particularly important creative decision was the use of an intimate a cappella passage following the bridge, allowing the vocal performance to stand alone before building into a triumphant final chorus. This contrast reinforces the journey from personal reflection to unapologetic self-expression.

Through human creative direction and generative AI collaboration, my goal was to create an uplifting anthem that encourages listeners to celebrate their individuality, recognize their resilience, and embrace the person they have always been capable of becoming.
`,
    lyrics: ``
  },
  {
    title: "Freud Me Once, Freud Me Twice",
    genre: "Dance-pop, comedy",
    audio: "",
    cover: "",
    suno: "",
    inspiration: `
Freud Me Once, Freud Me Twice is a theatrical comedy song that transforms the language of psychology and psychoanalysis into an unapologetically flirtatious pop anthem.

The creative concept was to explore the absurdity of attempting to rationalize irrational attraction through intellectual and scientific frameworks. References to Freud’s id and superego, Pavlovian conditioning, and Rorschach inkblot tests are reimagined as playful metaphors for desire, temptation, and romantic obsession.

The title itself establishes the song’s irreverent tone through a double entendre, while the lyrics deliberately juxtapose sophisticated psychological terminology with instinctive human behavior.

The performance is structured as a musical comedy sketch, incorporating spoken therapeutic dialogue, expressive female vocals, infectious dance rhythms, and exaggerated theatrical delivery. The contrast between the narrator’s increasingly uninhibited behavior and the clinical seriousness of psychological analysis culminates in a deadpan medical diagnosis: “Terminally horny.”

Through human creative direction and generative AI collaboration, my goal was to create a song that rewards listeners with both an immediately memorable musical hook and additional layers of humor upon repeated listening.

Ultimately, Freud Me Once, Freud Me Twice celebrates the ridiculousness of human desire while demonstrating that intellectual wordplay and accessible pop entertainment can coexist.
`,
    lyrics: ``
  },
  {
    title: "Kiss Me Like You Hate Me",
    genre: "Rock",
    audio: "audio/kiss-me-like-you-hate-me.mp3",
    cover: "images/kiss-me-like-you-hate-me.jpg",
    suno: "",
    inspiration: `
Kiss Me Like You Hate Me explores the contradiction between intense physical attraction and emotional incompatibility. The song captures the irresistible chemistry between two people who recognize that their relationship is destructive yet continually find themselves drawn back together.

The creative concept centers on the blurred boundaries between passion, anger, desire, and resentment. Lyrical imagery involving gasoline, cigarettes, fire, and crossed boundaries reinforces the volatility of a relationship fueled by conflicting emotions.

The title and central hook deliberately combine two seemingly incompatible actions, transforming that contradiction into a memorable and immediately recognizable musical statement. The lyrics balance seductive confidence with playful antagonism, creating a narrative in which neither character is entirely innocent.

The musical direction reinforces this tension through aggressive electric guitars, driving percussion, dance-inspired rhythms, and a charismatic vocal performance. The combination of rock intensity and pop accessibility was intended to create a song that feels dangerous, energetic, and irresistibly catchy.

Through human creative direction and generative AI collaboration, my goal was to create a contemporary rock anthem that captures the unpredictable nature of attraction while delivering a distinctive lyrical concept and an infectious, commercially accessible chorus.
`,
    lyrics: `
[Verse 1]

You walked in looking like a loaded gun,
I rolled my eyes, you said, “Oh, this’ll be fun.”
We know exactly how this night will end,
You’ll cross the line, I’ll cross it back again.
You know the buttons underneath my skin,
I know the trouble hiding in your grin.
We could be smart, we could just walk away—
But where’s the fun in acting that way?

[Chorus]

Kiss me like you hate me,
Pull me in and drive me crazy.
Say you never wanna see me,
While your hands are underneath me.
We can fight about it later,
Right now, baby, do me a favor—
If loving me’s the last thing you wanna do,
Kiss me like you hate me
Like I hate you too.
Kiss me like you hate me
Like I hate you too.

[Verse 2]

You say I’m arrogant, I say you’re insane,
You light the fuse then act like I’m to blame.
We’ve broken up at least a hundred times,
But every time we leave, our bodies change our minds.
Your friends all say that I’m your worst mistake,
Mine say you’re one I really shouldn’t make.
They’re probably right, but what the hell do they know?
You’re at my door—
So here we go.

[Chorus]

Kiss me like you hate me,
Pull me in and drive me crazy.
Say you never wanna see me,
While your hands are underneath me.
We can fight about it later,
Right now, baby, do me a favor—
If loving me’s the last thing you wanna do,
Kiss me like you hate me
Like I hate you too.

[Bridge – stripped down, building]

Tell me I’m the worst you’ve had,
Tell me you’re not coming back.
Tell me this is our last time—
You’re a terrible liar,
And so am I.

[Final Chorus – explosive]

Kiss me like you hate me,
Pull me in and drive me crazy.
Say tomorrow you’ll erase me,
But tonight you’re gonna chase me.
We can fight about it later,
Right now, baby, do me a favor—
If loving me’s the last thing you wanna do,
Kiss me like you hate me,
Like I hate you—
Kiss me like you hate me,
Like I hate you too.
`
  },
  {
    title: "Letting Go",
    genre: "Pop",
    audio: "",
    cover: "",
    suno: "",
    inspiration: `
Letting Go explores the emotional exhaustion of investing in relationships where effort, attention, and affection are not reciprocated. Rather than focusing on heartbreak or confrontation, the song examines the quieter realization that constantly waiting to be chosen can come at the expense of one’s own happiness.

The lyrics use relatable everyday experiences, including unanswered messages, canceled plans, and a quiet phone, to communicate the loneliness of a one-sided relationship. As the narrative progresses, these same experiences take on a different meaning, transforming from symbols of rejection into symbols of peace and emotional independence.

The central declaration, “I found out peace is letting go,” captures the song’s emotional turning point. The message is not about becoming indifferent toward others, but about recognizing that self-worth should not depend on another person’s willingness to reciprocate.

The musical direction combines vulnerable storytelling with powerful female vocals, cinematic production, and an expansive pop chorus. This contrast reinforces the transition from disappointment and uncertainty toward confidence and liberation.

Through human creative direction and generative AI collaboration, my goal was to create an emotionally relatable pop anthem that reminds listeners that sometimes the most empowering decision is to stop waiting for someone else to choose you and finally choose yourself.
`,
    lyrics: ``
  },
  {
    title: "One Small Decision",
    genre: "Country",
    audio: "",
    cover: "",
    suno: "",
    inspiration: `
One Small Decision explores how seemingly insignificant choices can fundamentally alter the course of our lives. The song begins with an ordinary decision on a Friday night and develops parallel narratives that illustrate how that single moment could lead to entirely different futures.

One timeline explores the relationships and experiences that emerge from choosing to go out, while an alternative timeline imagines the opportunities, creative breakthroughs, and personal achievements that might result from choosing to stay home.

An important creative decision was to portray both possible futures as meaningful and fulfilling. Rather than suggesting that one path represents success and the other regret, the song celebrates the extraordinary possibilities contained within ordinary moments.

The recurring chorus connects these parallel narratives through a central reflection on the relationship between chance, choice, and identity. The organic country production and emotionally expressive vocal delivery reinforce the intimate, reflective nature of the storytelling.

Through human creative direction and generative AI collaboration, my goal was to create a thought-provoking country song that encourages listeners to reflect on the countless decisions that have shaped their own lives and the infinite possibilities that exist within even the smallest moments.
`,
    lyrics: ``
  },
  {
    title: "Phoenix",
    genre: "Cinematic rock",
    audio: "",
    cover: "",
    suno: "",
    inspiration: `
Phoenix explores the struggle to maintain one’s identity and self-worth in a world where public criticism and outside opinions can become overwhelming.

The lyrics address the pressures of headlines, negative comments, and external judgment, transforming these experiences into a declaration of personal resilience. The mythical phoenix serves as the central metaphor, representing the ability to emerge from adversity with renewed confidence and strength.

The recurring declaration, “I rise, I ignite, I soar,” captures the emotional transformation at the heart of the song. Rather than allowing criticism to define the narrator, the song reclaims that experience as a source of empowerment.

The cinematic rock performance reinforces this transformation through powerful vocal delivery, dramatic musical progression, and an anthemic chorus. The musical intensity reflects the transition from confronting external negativity to embracing personal freedom and determination.

Through human creative direction and generative AI collaboration, my goal was to create an empowering rock anthem that reminds listeners that their identity is not determined by the opinions of others, but by their own ability to rise again.
`,
    lyrics: ``
  },
  {
    title: "Written in the Stars",
    genre: "Romantic pop",
    audio: "",
    cover: "",
    suno: "",
    inspiration: `
Written in the Stars explores the romantic possibility that seemingly random encounters may be part of a greater destiny. The song transforms an ordinary first meeting into an extraordinary moment that changes the course of two people’s lives.

The narrative begins with a chance encounter in a park and develops through intimate, everyday experiences, including walking together long enough to miss the last train home. These grounded details create a relatable human story that contrasts with the expansive celestial imagery throughout the chorus.

The recurring declaration, “We were written in the stars,” serves as both the central musical hook and the emotional foundation of the song, capturing the feeling that two people were somehow destined to find one another.

The musical direction reinforces this contrast through intimate verses, atmospheric instrumentation, soaring melodies, and an expansive final chorus. A stripped-back bridge creates a moment of vulnerability before the music builds toward its emotional climax.

Through human creative direction and generative AI collaboration, my goal was to create a timeless romantic pop anthem that captures the wonder of unexpected connection and the extraordinary significance that ordinary moments can hold.
`,
    lyrics: ``
  },
  {
    title: "Out of My Mind",
    genre: "Dance-pop",
    audio: "",
    cover: "",
    suno: "",
    inspiration: `
Out of My Mind explores the exhilarating loss of rational judgment that accompanies irresistible attraction. The song captures the internal conflict between recognizing the consequences of desire and willingly surrendering to it.

A central creative objective was to challenge conventional pop songwriting by incorporating unexpected vocabulary, unconventional rhymes, and sophisticated lyrical imagery without sacrificing musical accessibility.

The opening imagery of someone arriving like an alibi, along with phrases such as “weaponize that smile,” establishes a playful narrative in which attraction becomes a calculated disruption of the narrator’s self-control.

The verses deliberately contrast with the repetitive and immediately memorable central hook, “You got me out of my, out of my mind.” This balance between lyrical complexity and melodic simplicity creates a song that rewards attentive listening while remaining accessible as a dance-pop anthem.

The musical direction draws inspiration from the glossy, energetic dance-pop of the late 1990s and early 2000s, combining nostalgic production influences with contemporary pop songwriting.

Through human creative direction and generative AI collaboration, my goal was to demonstrate that intellectually playful lyrics, theatrical confidence, and infectious commercial pop can coexist within the same song.
`,
    lyrics: ``
  },
  {
    title: "No Permission Needed",
    genre: "Arena rock",
    audio: "",
    cover: "",
    suno: "",
    inspiration: `
No Permission Needed explores the realization that constantly seeking approval from others can prevent us from living authentically. The song follows a narrator who has spent years minimizing his identity, accommodating expectations, and suppressing his own desires to avoid disappointing others.

The lyrics employ vivid metaphors to communicate this emotional restraint. Lines such as “I kept my thunder locked under my tongue” and “This life ain’t an audition” capture the tension between self-expression and the pressure to satisfy external expectations.

The central declaration, “I don’t need permission,” transforms this internal conflict into a defiant statement of personal independence. As the narrative progresses, the lyrics shift from reflecting on lost opportunities toward reclaiming ownership of one’s future.

The cinematic arena-rock direction reinforces this transformation through restrained verses, escalating musical intensity, powerful vocal delivery, and an expansive singalong chorus. The evolving final chorus and repeated title refrain bring the emotional journey to a triumphant conclusion.

Through human creative direction and generative AI collaboration, my goal was to create an empowering rock anthem that reminds listeners that authenticity is not something others must approve of, and that life is too valuable to spend waiting for permission to live it.
`,
    lyrics: ``
  },
  {
    title: "Wherever You Are",
    genre: "Dance-pop",
    audio: "",
    cover: "",
    suno: "",
    inspiration: `
Wherever You Are explores the idea that home is not defined by geography, familiar surroundings, or physical possessions, but by the emotional connection we share with someone we love.

The recurring declaration, “My heart is home wherever you are,” serves as the emotional foundation of the song, transforming a universal romantic sentiment into an uplifting and memorable dance-pop anthem.

The creative vision was to combine intimate romantic storytelling with the expansive, euphoric energy of electronic dance music. Drawing inspiration from mid-2000s Eurodance, the musical direction incorporates driving rhythms, soaring synthesizers, sparkling melodic textures, and powerful female vocals.

The arrangement balances emotional vulnerability with musical celebration. An energetic dance break and expressive bridge create contrasting moments of movement and reflection before building toward a triumphant festival-style final chorus.

Through human creative direction and generative AI collaboration, my goal was to create a song that connects with listeners both emotionally and physically, celebrating the universal desire for love, connection, and belonging through the uplifting power of dance music.
`,
    lyrics: ``
  },
  {
    title: "Greek God",
    genre: "Pop, comedy",
    audio: "audio/greek-god.mp3",
    cover: "images/greek-god.jpg",   // optional: upload art to the images folder
    suno: "",         // optional: link to the song on Suno
    inspiration: `
Greek God is a comedic romantic anthem that explores the amusing contradiction between intellectual sophistication and the complete loss of composure that can accompany overwhelming attraction.

Inspired by an exceptionally attractive man whose kindness and welcoming personality make him even more appealing, the song transforms romantic admiration into an elaborate journey through Greek mythology, philosophy, and classical literature.

References to Adonis, King Midas, Socrates, Achilles, the Trojan Horse, Medusa, and Pandora’s Box are reimagined through contemporary romantic humor, sophisticated wordplay, and playful double entendres. Rather than relying on conventional romantic clichés, the lyrics use classical references to communicate the narrator’s increasingly unsuccessful attempts to maintain his intellectual composure.

A central creative objective was to make the humor suggestive without becoming vulgar, allowing clever linguistic connections and unexpected interpretations to deliver the comedy.

The recurring exclamation, “Oh my God! He’s a Greek god!” provides an immediately recognizable musical hook that contrasts with the more elaborate vocabulary and intellectual references throughout the verses.

The Greek-inspired musical direction further reinforces the song’s thematic identity, creating a cohesive relationship between its lyrical concept, musical character, and comedic performance.

Through extensive human creative direction and generative AI collaboration, my goal was to create an original comedy song that rewards attentive listening, encourages repeated discovery of its lyrical jokes, and demonstrates that intellectual humor, romantic storytelling, and memorable popular music can coexist within a single entertaining recording.
`,
    lyrics: `
[Intro – Playful Call and Response]

Oh my God!
(He’s a Greek god!)
Oh my God!
(He’s a Greek god!)

[Verse 1]

If Adonis saw his photograph, he’d question his own reputation,
He’s a walking violation of aesthetic regulation.
I’m usually articulate, occasionally sophisticated,
But one look from him and I’m verbally incapacitated.

King Midas turned whatever he touched into gold,
But this guy’s got a heart worth more than riches untold.
He’s genuinely inviting, effortlessly exciting,
And somehow that makes him even more enticing.

[Pre-Chorus]

Socrates said wisdom starts with knowing nothing,
So why does every conversation leave me blushing?
I’ve got a thousand questions I’d love to explore,
But most aren’t appropriate outside a bedroom door.

[Chorus]

He’s my alpha, my omega, every letter in between,
Got me stumbling through my Greek pronunciation.
I couldn’t tell a theta from a delta yesterday,
But I’d let him supervise my oral examination.

Those Doric columns pale in his reflection,
He’s a masterpiece of magnificent erection.
I’d happily abandon theoretical archaeology,
It’s all Greek to me, but I’d major in his anatomy!

[Post-Chorus]

Oh my God!
(He’s a Greek god!)
Oh my God!
(He’s a Greek god!)

[Verse 2]

The Trojans clearly underestimated Greek ingenuity,
I’d gladly surrender with reckless impunity.
If he showed up at my gates with something wooden,
I’d gladly let him in, though history says I shouldn’t.

Achilles had a heel, an unfortunate technicality,
Mine apparently comes with a Greek nationality.
One little smile and I’ve surrendered the fight,
He’s my greatest weakness, and I’m perfectly alright.

[Pre-Chorus]

Medusa’s gaze induced a state of petrification,
He’s producing quite a similar physiological reaction.
She turned entire bodies into solid stone,
His effects are rather localized, I’ve found on my own.

[Chorus]

He’s my alpha, my omega, every letter in between,
Got me stumbling through my Greek pronunciation.
I couldn’t tell a theta from a delta yesterday,
But I’d let him supervise my oral examination.

Those Doric columns pale in his reflection,
He’s a masterpiece of magnificent erection.
I’d happily abandon theoretical archaeology,
It’s all Greek to me, but I’d major in his anatomy!

[Post-Chorus]

Oh my God!
(He’s a Greek god!)
Oh my God!
(He’s a Greek god!)

[Bridge – Dramatic Build]

Somebody shut Pandora’s box before I make a confession,
My cultural fascination has become a Greek obsession.
I’ve exhausted every avenue of intellectual exploration,
Now I’m ready for some practical application!

[Final Chorus – Explosive]

He’s my alpha, my omega, every letter in between,
Got me stumbling through my Greek pronunciation.
I couldn’t tell a theta from a delta yesterday,
But I’d gladly volunteer for a private demonstration.

Those Doric columns pale in his reflection,
He’s a masterpiece of magnificent erection.
I’d like exclusive access to his private archaeology,
It’s all Greek to me, but I’d major in his anatomy!

[Outro – Layered Backing Vocals]

Oh my God!
(He’s a Greek god!)
Oh my God!
(He’s a Greek god!)
`
  },
  {
    title: "Shake the Whole Damn Ground",
    genre: "Pop rock",
    audio: "",
    cover: "",
    suno: "",
    inspiration: `
Shake the Whole Damn Ground was conceived as an anthem for standing beside those who cannot stand up for themselves. Rather than celebrating individual strength alone, the song explores the transformative power of compassion, solidarity, and collective courage.

The opening verse challenges conventional ideas of heroism by suggesting that extraordinary acts of kindness can begin with something as simple as refusing to walk away. Throughout the song, ordinary individuals are presented as capable of creating meaningful change through their willingness to support others.

The chorus deliberately contrasts tenderness with defiance. Beginning with the promise, “I’ll carry hope when yours runs dry,” the lyrics gradually build toward the powerful declaration, “We’ll shake the whole damn ground.” This progression transforms an intimate expression of support into a collective statement of resistance against exclusion and silence.

The bridge introduces the idea that compassion is self-perpetuating. Those who receive strength during their most vulnerable moments may eventually become a source of strength for others, creating an enduring cycle of hope.

The cinematic pop-rock direction reinforces this emotional journey through the contrast between vulnerability and anthemic power.

Through human creative direction and generative AI collaboration, my goal was to create an emotionally resonant anthem for anyone who has experienced marginalization, isolation, or injustice, while inspiring others to recognize the extraordinary impact of simply standing beside another human being.

Ultimately, the song is a reminder that we do not need to be heroes to change the world. Sometimes, we just need to refuse to walk away.
`,
    lyrics: ``
  },
  {
    title: "Unwrap You",
    genre: "Holiday, pop",
    audio: "audio/unwrap-you.mp3",
    cover: "images/unwrap-you.jpg",
    suno: "",
    inspiration: ``,
    lyrics: `
[Verse 1]

The snow keeps falling, the roads are white,
Looks like we’re staying right here tonight.
The wind is howling, the world’s on hold,
But here in your arms, I’ll never be cold.
The fire is dancing, the lights are low,
There’s nowhere to be and nowhere to go.
Let the whole world disappear from view,
There’s nowhere I’d rather be than with you.

[Chorus]

Wrap it up tight with a big red bow,
I’ve been so good, but tonight you wouldn’t know!
Underneath the tree, just me and you,
Got a little Christmas mischief to do!
No need for scissors, no need for glue,
I know exactly how to undo you!
nice all year, but tonight my halo’s askew,
All I wanna do is unwrap you!

[Verse 2]

From candy canes to Christmas lights,
To snowy walks on winter nights.
From mistletoe to melodies,
To ornaments upon the trees.
I’ve loved December all my life,
The stars, the snow, the candlelight.
But every Christmas dream comes true,
When I get to share it all with you.

[Chorus]

Wrap it up tight with a big red bow,
I’ve been so good, but tonight you wouldn’t know!
Underneath the tree, just me and you,
Got a little Christmas mischief to do!
No need for scissors, no need for glue,
I know exactly how to undo you!
nice all year, but tonight my halo’s askew,
All I wanna do is unwrap you!

[Bridge]

So let the snow fall, let the cold winds blow,
There’s something that I need you to know.
A thousand presents couldn’t make this true,
The greatest gift I’ve ever had is you.

[Final Chorus]

Wrap it up tight with a big red bow,
I’ve been so good, but tonight you wouldn’t know!
Underneath the tree, just me and you,
Got a little Christmas mischief to do!
No need for scissors, no need for glue,
I know exactly how to undo you!
nice all year, but tonight my halo’s askew,
All I wanna do is unwrap you!

[Outro]

All I wanna do is unwrap you!
Oh, baby, unwrap you!
Merry Christmas, just us two,
All I wanna do is unwrap you!
`
  },
  {
    title: "I’ll Carry Hope",
    genre: "Inspirational",
    audio: "",
    cover: "",
    suno: "",
    inspiration: ``,
    lyrics: ``
  },
  {
    title: "Love, Fifteen, Thirty, Forty",
    genre: "Country, comedy",
    audio: "audio/love-fifteen-thirty-forty.mp3",
    cover: "images/love-fifteen-thirty-forty.jpg",
    suno: "",
    inspiration: ``,
    lyrics: `
[Verse 1]

He walked onto court number three about a quarter after nine,
Broad shoulders, backwards cap, and a forehand down the line.
I figured I could take him, I’d been winning all week long,
Then he fired one right past me and I knew that I was wrong.
He gave me that little smile, said, “You ready for some more?”
I said, “Baby, keep ’em coming,” as he bounced the ball four-four.
He tossed it high, I watched him swing, forgot what I should do—
And somewhere ’tween the baseline and net,
I fell in love at deuce.

[Chorus – increasingly rapid delivery]

Love-fifteen, fifteen-all, thirty-fifteen, forty,
He’s runnin’ me from side to side and lookin’ mighty sporty.
Forty-thirty, deuce again, advantage, back to even,
Every time I think I’ve got him beat he gives me one more reason.
Forehand-backhand-crosscourt, baseline, serve-and-smash,
Drop-shot-lob-and-volley, better move your ass!
Game-set-match, catch my breath, but here’s the funny part—
We started out at love, now he’s servin’ for my heart!

[Verse 2]

Well I chased down every drop shot, nearly dove into the fence,
He said, “You always try this hard?” I said, “Only ever since
You showed up here this morning and started kickin’ my behind,”
He laughed and said, “Keep talking, boy, you’re running out of time.”
Now the scoreboard says seven five and sun is sinking low,
My legs are getting shaky but I ain’t about to go.
He leaned across the net and said, “You want another set?”
I said, “Best of three, best of five—
Hell, I ain’t finished yet!”

[Chorus – faster]

Love-fifteen-thirty-forty-deuce-advantage-in,
Advantage-out-deuce-number-two, here we go again!
One-two-three-four-five-six-seven, change the side,
He’s got me chasing every ball and swallowing my pride!
Forehand-backhand-crosscourt, down-the-line and fast,
Serve-and-volley, lob-and-smash, he’s got me running laps.
Game-set-match, outta breath and I’m fallin’ fast,
We Started out at LOVE And I’m hopin’ it’ll last!

[Bridge]

He said, “You keep on staring, boy, you’re gonna miss the ball,”
I said, “With you across the net, I’m surprised I can play at all.”
He laughed and hit an ace so hard I barely saw it pass,
I said, “Do that one more time—
And I will kick your ass.”

[Final Chorus – auctioneer-fast]

Love-fifteen, fifteen-all, thirty-fifteen, forty,
He’s runnin’ me from side to side and lookin’ mighty sporty.
Forty-thirty, deuce again, advantage, back to even,
Every time I think I’ve got him beat he gives me one more reason.
Forehand-backhand-crosscourt, baseline, serve-and-smash,
Drop-shot-lob-and-volley, better move your ass!
Game-set-match, catch my breath, but here’s the funny part—
We started out at love, now he’s servin’ for my heart!
`
  }
];
