let nextId = 0

const entry = (category, tradition, reference, content) => ({
  id: `wisdom-${nextId += 1}`,
  category,
  tradition,
  reference,
  content,
})

export const categoryMeta = {
  quotes: {
    title: 'Quotes',
    description: 'Short standalone lines of wisdom',
    accent: 'amber',
  },
  facts: {
    title: 'Facts',
    description: 'Historical and contextual notes',
    accent: 'gold',
  },
  stories: {
    title: 'Stories',
    description: 'Condensed narratives and parables',
    accent: 'rose',
  },
  advice: {
    title: 'Life Advice',
    description: 'Practical guidance for daily life',
    accent: 'sand',
  },
}

export const contentPool = [
  entry('quotes', 'bible', 'Bible, Genesis', 'In the beginning God created the heaven and the earth.'),
  entry('quotes', 'bible', 'Bible, Psalms', 'The LORD is my shepherd; I shall not want.'),
  entry('quotes', 'bible', 'Bible, Psalms', 'O taste and see that the LORD is good: blessed is the man that trusteth in him.'),
  entry('quotes', 'bible', 'Bible, Psalms', 'Be still, and know that I am God.'),
  entry('quotes', 'bible', 'Bible, Psalms', 'Cast thy burden upon the LORD, and he shall sustain thee.'),
  entry('quotes', 'bible', 'Bible, Psalms', 'What time I am afraid, I will trust in thee.'),
  entry('quotes', 'bible', 'Bible, Psalms', 'Teach us to number our days, that we may apply our hearts unto wisdom.'),
  entry('quotes', 'bible', 'Bible, Psalms', 'This is the day which the LORD hath made; we will rejoice and be glad in it.'),
  entry('quotes', 'bible', 'Bible, Psalms', 'Thy word is a lamp unto my feet, and a light unto my path.'),
  entry('quotes', 'bible', 'Bible, Ecclesiastes', 'To every thing there is a season, and a time to every purpose under the heaven.'),
  entry('quotes', 'bible', 'Bible, Isaiah', 'Thou wilt keep him in perfect peace, whose mind is stayed on thee.'),
  entry('quotes', 'bible', 'Bible, Isaiah', 'They that wait upon the LORD shall renew their strength.'),
  entry('quotes', 'bible', 'Bible, Isaiah', 'Fear thou not; for I am with thee.'),
  entry('quotes', 'bible', 'Bible, John', 'For God so loved the world, that he gave his only begotten Son.'),
  entry('quotes', 'bible', 'Bible, Romans', 'All things work together for good to them that love God.'),

  entry('quotes', 'quran', 'Quran, Al-Fatihah', 'Thee (alone) we worship; Thee (alone) we ask for help.'),
  entry('quotes', 'quran', 'Quran, Al-Baqarah', 'This is the Scripture whereof there is no doubt, a guidance unto those who ward off evil.'),
  entry('quotes', 'quran', 'Quran, Al-Baqarah', 'Allah! There is no deity save Him, the Alive, the Eternal.'),
  entry('quotes', 'quran', 'Quran, Al-Baqarah', 'Allah tasketh not a soul beyond its scope.'),
  entry('quotes', 'quran', 'Quran, Al Imran', 'Faint not nor grieve, for ye will overcome them if ye are believers.'),
  entry('quotes', 'quran', "Quran, Al-Ma'idah", 'Deal justly, that is nearer to your duty.'),
  entry('quotes', 'quran', "Quran, Ar-Ra'd", 'Verily in the remembrance of Allah do hearts find rest.'),
  entry('quotes', 'quran', 'Quran, Al-Isra', 'Speak unto them a gracious word.'),
  entry('quotes', 'quran', 'Quran, Az-Zumar', 'Despair not of the mercy of Allah.'),
  entry('quotes', 'quran', 'Quran, Qaf', 'We are nearer to him than his jugular vein.'),
  entry('quotes', 'quran', 'Quran, Ar-Rahman', 'Which is it, of the favours of your Lord, that ye deny?'),
  entry('quotes', 'quran', 'Quran, Ad-Duhaa', 'Thy Lord hath not forsaken thee nor doth He hate thee.'),
  entry('quotes', 'quran', 'Quran, Ash-Sharh', 'Lo! with hardship goeth ease.'),
  entry('quotes', 'quran', 'Quran, Ash-Sharh', 'So when thou art relieved, still toil.'),
  entry('quotes', 'quran', 'Quran, Al-Ikhlas', 'Say: He is Allah, the One!'),

  entry('quotes', 'gita', 'Bhagavad Gita, Ch. 2', 'How hath this weakness taken thee? Wake, be thyself, arise.'),
  entry('quotes', 'gita', 'Bhagavad Gita, Ch. 2', 'The wise in heart mourn not for those that live, nor those that die.'),
  entry('quotes', 'gita', 'Bhagavad Gita, Ch. 2', 'Never the spirit was born; the spirit shall cease to be never.'),
  entry('quotes', 'gita', 'Bhagavad Gita, Ch. 2', 'As one layeth his worn-out robes away, so putteth by the spirit lightly its garb of flesh.'),
  entry('quotes', 'gita', 'Bhagavad Gita, Ch. 2', 'Weapons reach not the Life; flame burns it not.'),
  entry('quotes', 'gita', 'Bhagavad Gita, Ch. 2', 'Let right deeds be thy motive, not the fruit which comes from them.'),
  entry('quotes', 'gita', 'Bhagavad Gita, Ch. 3', "Work is more excellent than idleness; the body's life proceeds not, lacking work."),
  entry('quotes', 'gita', 'Bhagavad Gita, Ch. 3', 'It is better to do thine own task imperfectly than another\'s task well.'),
  entry('quotes', 'gita', 'Bhagavad Gita, Ch. 6', 'Let each man raise the Self by Soul, not trample down his Self.'),
  entry('quotes', 'gita', 'Bhagavad Gita, Ch. 6', "The heart of men is unfixed; to hold it is like taming the wind."),
  entry('quotes', 'gita', 'Bhagavad Gita, Ch. 9', 'Whoso shall offer Me in faith and love a leaf, a flower, a fruit, or water, that offering I accept.'),
  entry('quotes', 'gita', 'Bhagavad Gita, Ch. 9', 'Be certain none can perish, trusting Me!'),
  entry('quotes', 'gita', 'Bhagavad Gita, Ch. 11', "If there should rise suddenly within the skies sunburst of a thousand suns, then might that radiance be dreamed of."),
  entry('quotes', 'gita', 'Bhagavad Gita, Ch. 12', 'Who hateth nought of all which lives, living himself benign and compassionate, that man I love.'),
  entry('quotes', 'gita', 'Bhagavad Gita, Ch. 18', 'Fly to Me alone. Make Me thy single refuge.'),

  entry('facts', 'bible', 'Bible, Genesis', 'Genesis opens with creation in six days and a seventh day of rest, establishing one of the Bible\'s foundational rhythms.'),
  entry('facts', 'bible', 'Bible, Genesis', 'Adam and Eve are presented as the first man and woman, and Eden becomes the Bible\'s first setting of innocence, choice, and exile.'),
  entry('facts', 'bible', 'Bible, Genesis', 'The flood narrative centers on Noah, the ark, and a covenant marked by the rainbow after the waters recede.'),
  entry('facts', 'bible', 'Bible, Genesis', 'Abraham is called to leave his homeland and becomes the central covenant figure for land, descendants, and blessing.'),
  entry('facts', 'bible', 'Bible, Genesis', 'Joseph\'s rise in Egypt comes through dream interpretation, turning imprisonment into influence during famine.'),
  entry('facts', 'bible', 'Bible, Exodus', 'The Exodus story frames Israel\'s liberation from slavery under Moses and becomes a defining memory of deliverance.'),
  entry('facts', 'bible', 'Bible, Exodus', 'The Ten Commandments are given at Sinai as part of covenant law and remain among the Bible\'s most widely known teachings.'),
  entry('facts', 'bible', 'Bible, Joshua', 'Joshua leads Israel across the Jordan and into Canaan after the wilderness years.'),
  entry('facts', 'bible', 'Bible, 2 Samuel', 'David establishes Jerusalem as the royal city, making it central to the Bible\'s political and spiritual imagination.'),
  entry('facts', 'bible', 'Bible, 1 Kings', 'Solomon\'s temple becomes the focal place of worship in Jerusalem and a major symbol of divine presence.'),
  entry('facts', 'bible', 'Bible, 1 Kings', 'After Solomon, the united kingdom divides into the northern kingdom of Israel and the southern kingdom of Judah.'),
  entry('facts', 'bible', 'Bible, 2 Kings and Ezra', 'The Babylonian exile and later return shape much of the Bible\'s later history and prophetic reflection.'),
  entry('facts', 'bible', 'Bible, Matthew and Luke', 'The Gospels place the birth of Jesus in Bethlehem during the reign of Herod.'),
  entry('facts', 'bible', 'Bible, Gospels', 'The crucifixion and resurrection of Jesus stand at the center of the New Testament witness.'),
  entry('facts', 'bible', 'Bible, Acts', 'Pentecost in Acts marks the dramatic public beginning of the early church after the coming of the Holy Spirit.'),

  entry('facts', 'quran', 'Quran, Al-Baqarah', 'The Quran describes humanity as appointed to stewardship on earth, presenting human life as both honor and responsibility.'),
  entry('facts', 'quran', "Quran, Al-An'am", 'The Quran repeatedly draws attention to gardens, crops, and harvest, linking gratitude with restraint and generosity.'),
  entry('facts', 'quran', 'Quran, An-Nahl', 'Honey and the bee appear as signs of divine ordering, with the bee described as inspired in its dwelling and labor.'),
  entry('facts', 'quran', 'Quran, Al-Anbiya', 'A famous cosmic image describes the heavens and the earth as once joined before being parted, with life made from water.'),
  entry('facts', 'quran', 'Quran, Al-Anbiya', 'The sky is described as a guarded roof, one of many places where the Quran turns attention toward creation as a sign.'),
  entry('facts', 'quran', "Quran, Al-Mu'minun", 'Human creation is portrayed in stages, moving from a drop to a formed body and living person.'),
  entry('facts', 'quran', 'Quran, An-Nur', 'The Quran classifies creatures by how they move, noting animals that go on bellies, two legs, and four.'),
  entry('facts', 'quran', 'Quran, Ya-Sin', 'Creation in pairs is a recurring Quranic motif, applied to plants, people, and things beyond human knowledge.'),
  entry('facts', 'quran', 'Quran, Az-Zumar', 'Rain, springs, and the cycle of green growth to withered chaff are used as reflective signs of provision and change.'),
  entry('facts', 'quran', 'Quran, Adh-Dhariyat', 'The heavens are described as built with might and made vast.'),
  entry('facts', 'quran', 'Quran, Adh-Dhariyat', 'The Quran links paired creation with reflection, turning natural patterns into moral and spiritual reminders.'),
  entry('facts', 'quran', 'Quran, Al-Hadid', 'Iron is described as having mighty power and many uses for humankind, blending symbolic and practical significance.'),
  entry('facts', 'quran', 'Quran, Al-Mulk', 'The seven heavens appear as a layered image of order, harmony, and absence of rift.'),
  entry('facts', 'quran', "Quran, An-Naba'", 'The earth and the mountains are described with architectural imagery, like a broad expanse and stabilizing bulwarks.'),
  entry('facts', 'quran', 'Quran, Yusuf', 'The Quran gives Joseph an entire surah-length narrative, one of its most sustained story arcs.'),

  entry('facts', 'gita', 'Bhagavad Gita, Introduction', 'The Bhagavad Gita is presented as an episode within the larger Mahabharata epic.'),
  entry('facts', 'gita', 'Bhagavad Gita, Introduction', 'The source edition is Edwin Arnold\'s poetic English rendering, titled "The Song Celestial."'),
  entry('facts', 'gita', 'Bhagavad Gita, Overview', 'The text frames itself as a dialogue between Arjuna and Krishna on the battlefield of Kurukshetra.'),
  entry('facts', 'gita', 'Bhagavad Gita, Overview', 'The conversation begins just before battle, when Arjuna is overwhelmed by grief and moral confusion.'),
  entry('facts', 'gita', 'Bhagavad Gita, Ch. 1', 'Chapter 1 is commonly known as the distress of Arjuna, setting the emotional and ethical crisis of the work.'),
  entry('facts', 'gita', 'Bhagavad Gita, Ch. 2', 'Chapter 2 introduces many of the Gita\'s core teachings, including the immortality of the self and detached action.'),
  entry('facts', 'gita', 'Bhagavad Gita, Ch. 3', 'Chapter 3 centers on action, duty, and the problem of trying to avoid responsibility.'),
  entry('facts', 'gita', 'Bhagavad Gita, Ch. 6', 'Chapter 6 turns toward self-restraint, meditation, and the discipline of the mind.'),
  entry('facts', 'gita', 'Bhagavad Gita, Ch. 9', 'Chapter 9 presents devotion through what the poem calls kingly knowledge and kingly mystery.'),
  entry('facts', 'gita', 'Bhagavad Gita, Ch. 10', 'Chapter 10 catalogs divine manifestations across nature, virtue, power, and beauty.'),
  entry('facts', 'gita', 'Bhagavad Gita, Ch. 11', 'Chapter 11 contains the vision of Krishna\'s universal form, one of the Gita\'s most memorable scenes.'),
  entry('facts', 'gita', 'Bhagavad Gita, Ch. 12', 'Chapter 12 focuses on devotion and the qualities of the person beloved by the Divine.'),
  entry('facts', 'gita', 'Bhagavad Gita, Ch. 18', 'The Gita closes with Arjuna declaring that his delusion is gone and he is ready to act.'),
  entry('facts', 'gita', 'Bhagavad Gita, Structure', 'The source edition lists 18 chapters, giving the work a compact but layered structure.'),
  entry('facts', 'gita', 'Bhagavad Gita, Setting', 'Krishna serves as Arjuna\'s charioteer, placing divine instruction in the middle of worldly duty rather than far from it.'),

  entry(
    'stories',
    'bible',
    'Bible, Genesis 1-2',
    `In the beginning, God created the heavens and the earth. The world was formless and dark, but God spoke light into existence and began shaping creation with order and purpose.

Day by day, the sky, seas, land, plants, lights, animals, and humankind came into being. Each stage is declared good, and the whole work reaches completion in rest.

The story presents creation not as chaos winning, but as goodness, rhythm, and meaning set in place.`
  ),
  entry(
    'stories',
    'bible',
    'Bible, Genesis 3',
    `Adam and Eve lived in a garden of abundance with one command not to cross. A serpent tempted them to doubt, and they reached for the forbidden fruit.

The act opened their eyes to shame and distance. Instead of walking openly with God, they hid.

Though God clothed them, they were sent out from Eden. The story holds together dignity, disobedience, and the sorrow of broken trust.`
  ),
  entry(
    'stories',
    'bible',
    'Bible, Genesis 6-9',
    `As violence spread through the earth, Noah stood out as one who walked with God. He was told to build an ark before a flood that would wash over the world.

Noah obeyed through a task that must have seemed impossible. When the waters rose, his household and the creatures with him were preserved inside the ark.

After the flood, God set a rainbow in the sky as the sign of covenant mercy. The story joins judgment, rescue, and a promise for the future.`
  ),
  entry(
    'stories',
    'bible',
    'Bible, Genesis 12, 15, 17',
    `Abram was called to leave his homeland and go toward a land God would show him. The promise sounded larger than his circumstances: a people, a future, and blessing for the nations.

He traveled without visible certainty, trusting a word he could not yet measure. Even before the promise was fulfilled, he learned to move by faith.

Renamed Abraham, he became a lasting model of trust that walks before it sees.`
  ),
  entry(
    'stories',
    'bible',
    'Bible, Exodus 3 and 12-14',
    `Moses first met God in a bush that burned without being consumed. There he received a call to return to Egypt and confront the power that held his people in bondage.

After the Passover night, Israel left in haste, but Pharaoh's army closed in at the sea. The people felt trapped between water and violence.

Then a path opened through the waters. The escape became the Bible's great memory of deliverance, born in fear but sealed in freedom.`
  ),
  entry(
    'stories',
    'bible',
    'Bible, Exodus 19-20',
    `At Sinai, the mountain shook with thunder, cloud, and fire as Israel gathered below. The God who had rescued them now spoke as the Holy One who would shape their life together.

The commandments given there were more than regulations. They named a way of living marked by reverence, truth, justice, and rest.

Sinai stands as the meeting point of rescue and responsibility.`
  ),
  entry(
    'stories',
    'bible',
    'Bible, Joshua 6',
    `Jericho was heavily fortified, and the people of Israel were not given a normal battle plan. Instead, they were told to march in silence around the city for days.

On the seventh day, the priests blew the trumpets and the people shouted. The walls fell, not by strategy alone, but by obedience joined to trust.

The story turns victory into a lesson about relying on God's direction rather than visible odds.`
  ),
  entry(
    'stories',
    'bible',
    'Bible, 1 Samuel 3',
    `Samuel was still a boy when he heard his name in the night. Thinking Eli had called him, he ran again and again before learning that the voice was from God.

When he finally answered, "Speak, for thy servant heareth," a new chapter of calling began. Samuel received a hard message and carried it faithfully.

His story begins not with power, but with listening.`
  ),
  entry(
    'stories',
    'bible',
    'Bible, 2 Samuel 11-12 and Psalm 51',
    `David used power selfishly and tried to bury the harm he had done. The prophet Nathan confronted him with a story that exposed the truth he had hidden.

David's response was not self-defense but confession. He admitted his sin and sought mercy from the God he had offended.

The story remains powerful because it does not deny consequences, yet it shows repentance as a real turning of the heart.`
  ),
  entry(
    'stories',
    'bible',
    'Bible, Jonah 1-4',
    `Jonah was sent to warn Nineveh, but he ran in the opposite direction. A violent storm rose, and after he was thrown into the sea, he was swallowed by a great fish.

When Jonah finally preached, the city repented. But instead of rejoicing, he struggled with the mercy shown to people he did not want forgiven.

The story asks whether the heart can welcome compassion even for the undeserving.`
  ),
  entry(
    'stories',
    'bible',
    'Bible, Luke 1-2',
    `Mary received astonishing news from the angel Gabriel: she would bear a son called Jesus. Her answer was humble trust in the middle of the impossible.

Jesus was born in Bethlehem in striking simplicity, laid in a manger while shepherds heard heavenly songs announcing good news of great joy.

The scene carries both tenderness and magnitude, placing hope in an ordinary setting.`
  ),
  entry(
    'stories',
    'bible',
    'Bible, Mark 1 and Luke 5',
    `Jesus called fishermen while they were still at work by the Sea of Galilee. He met them in the middle of ordinary labor rather than after they had proven themselves.

After a miraculous catch, Peter saw both Jesus' authority and his own unworthiness. Yet the response he received was invitation, not rejection.

The nets were left behind, and a new vocation began.`
  ),
  entry(
    'stories',
    'bible',
    'Bible, Luke 10',
    `Jesus told of a man beaten and left on the road. Several respected people passed him by, keeping their distance from another person's pain.

A Samaritan stopped, treated the wounds, and carried the stranger to safety. He spent his own resources to make sure the care continued.

The parable redefines neighbor-love as practical mercy, not mere sentiment.`
  ),
  entry(
    'stories',
    'bible',
    'Bible, Luke 15',
    `A younger son demanded his inheritance, wasted it, and found himself starving far from home. Broken by loss, he rehearsed a return as a servant, not a son.

But while he was still far off, his father ran to meet him, embraced him, and restored him with celebration. Mercy arrived before the speech was finished.

The older brother's resentment gives the story its sharper edge: grace can offend those who think it should be earned.`
  ),
  entry(
    'stories',
    'bible',
    'Bible, Gospels',
    `After Jesus was crucified and buried, his followers came to the tomb expecting grief. Instead, they found the stone rolled away and the place empty.

Messengers announced that he had risen, and soon the frightened disciples were meeting him alive. Sorrow gave way to astonishment.

The resurrection became the turning point of their witness, where fear became hope and defeat was reread as victory.`
  ),

  entry(
    'stories',
    'quran',
    'Quran, Al-Baqarah and Ta-Ha',
    `Allah announced to the angels that He would place a vicegerent on the earth and taught Adam the names of things. The story presents human life as honored, knowledgeable, and morally tested from the very beginning.

Adam and his wife were allowed to dwell in the Garden with one clear limit, but Iblis whispered and they slipped. Earthly life began under trial, yet guidance and mercy were not withdrawn.

The account holds together dignity, forgetfulness, and repentance.`
  ),
  entry(
    'stories',
    'quran',
    'Quran, Hud and Nuh',
    `Noah called his people patiently, by day and by night, to worship Allah alone. Yet the leaders mocked him and treated the warning as foolishness.

When rejection hardened, Allah instructed Noah to build the Ark. The flood came, and those who trusted in lineage or mountains rather than divine mercy were swept away.

The story honors perseverance in truth even when response is painfully small.`
  ),
  entry(
    'stories',
    'quran',
    "Quran, Al-An'am and Al-Anbiya",
    `Abraham challenged the idols of his people and reasoned that passing stars, moon, and sun could not be worthy of worship. He turned instead to the Creator of the heavens and the earth.

When he shattered the idols, the people answered with fury rather than reflection and cast him into the fire. Allah made the fire cool and safe for him.

The story presents clear thinking, courage, and devotion under pressure.`
  ),
  entry(
    'stories',
    'quran',
    'Quran, As-Saffat and Al-Baqarah',
    `Abraham saw in a dream that he must sacrifice his son, and he shared the burden openly. Father and son met the command with submission rather than panic.

At the moment of surrender, Allah ransomed the boy with a great sacrifice. The test was not pointless loss, but a revelation of trust.

The story binds obedience with mercy.`
  ),
  entry(
    'stories',
    'quran',
    'Quran, Yusuf',
    `Joseph told his father of a dream in which heavenly bodies bowed before him. That promise looked distant when jealousy led his brothers to cast him into a well and sell him away.

In Egypt he endured temptation, false accusation, and prison, yet Allah opened a path through patience and wisdom. Dream interpretation lifted him from confinement to authority during famine.

When his family finally stood before him, Joseph answered betrayal with forgiveness. The long arc of the story turns harm into providence.`
  ),
  entry(
    'stories',
    'quran',
    'Quran, Ta-Ha and Ash-Shuara',
    `Moses was called at the sacred valley and sent to Pharaoh with signs, though he feared his own weakness. Allah answered his hesitation with reassurance and gave Aaron as support.

Pharaoh answered with arrogance, but the truth outshone the sorcerers and exposed the limits of tyranny. When the sea opened for the Children of Israel, oppression lost its final hold.

The story is one of liberation through revelation.`
  ),
  entry(
    'stories',
    'quran',
    'Quran, Al-Kahf',
    `Moses traveled in search of a servant of Allah who had been given special mercy and knowledge. He was warned that he would struggle to stay patient with what he could not yet understand.

A damaged boat, a slain youth, and a repaired wall all looked troubling at first. Only later were the hidden mercies behind those acts made known.

The account teaches humility before wisdom larger than immediate appearances.`
  ),
  entry(
    'stories',
    'quran',
    'Quran, Al Imran and Maryam',
    `Mary received glad tidings of a child by Allah's command though no man had touched her. The announcement was astonishing, but she answered with submission rather than self-assertion.

She bore Jesus in hardship and returned to her people carrying him under suspicion and grief. By Allah's leave, the infant spoke in the cradle and declared himself a servant of Allah.

The story honors both mother and son while centering divine power.`
  ),
  entry(
    'stories',
    'quran',
    "Quran, Al-A'raf and Hud",
    `Hud was sent to the people of 'Ad, who took pride in their strength and monuments. He warned them not to let power harden into arrogance.

They answered with ridicule and carried on as though permanence belonged to them. A devastating wind left their confidence useless.

Their memory survives as a lesson about the fragility of worldly might.`
  ),
  entry(
    'stories',
    'quran',
    "Quran, Al-A'raf and Ash-Shuara",
    `Salih preached to Thamud, a people skilled in carving dwellings from the mountains. A she-camel was given to them as a sign and a trust.

The warning was simple: let the sign stand and do not harm it. Defiance grew instead, and when the camel was struck down, a dreadful blast followed.

The story warns against demanding signs only to reject them when they arrive.`
  ),
  entry(
    'stories',
    'quran',
    "Quran, Al-A'raf and Hud",
    `Lot called his people away from shameless wrongdoing and urged them toward fear of Allah and purity. The response was mockery and threats of expulsion.

When the appointed time came, Lot was told to depart by night while destruction fell behind him. Even nearness to a prophet did not save those whose loyalty stayed with corruption.

The account treats moral collapse as a communal disease, not a private detail.`
  ),
  entry(
    'stories',
    'quran',
    'Quran, Al-Baqarah and Sad',
    `When the Children of Israel asked for a king, Talut was appointed despite objections to his status. His leadership quickly became a test of discipline rather than display.

Against a much stronger enemy, the believers prayed for patience and firmness. David struck down Jalut by Allah's leave, and new authority followed.

The story turns attention away from numbers and toward steadfast trust.`
  ),
  entry(
    'stories',
    'quran',
    'Quran, An-Naml and Saba',
    `Solomon was granted a kingdom of unusual breadth, with command over wind, jinn, and ordered ranks. Yet the Quran frames his rule as a gift that required gratitude and wise judgment.

His encounter with the Queen of Sheba shows power exercised with restraint and purpose. Signs of truth moved her toward submission to Allah.

The story pairs sovereignty with humility rather than self-glory.`
  ),
  entry(
    'stories',
    'quran',
    'Quran, Al-Anbiya and As-Saffat',
    `Jonah went off in anger and found himself swallowed by a great fish, enclosed in darkness with nowhere to turn. There he confessed his wrong and called upon Allah.

Deliverance came through repentance. Even his people later became an example of a community that benefited from turning back before destruction fell.

The story is brief, but it shines with mercy after haste and despair.`
  ),
  entry(
    'stories',
    'quran',
    'Quran, Al-Kahf',
    `A group of young believers fled a hostile society and took refuge in a cave, asking Allah to spread mercy over their situation. Their withdrawal was not surrender to falsehood, but preservation of faith.

Allah caused them to sleep for many years and made their story a sign for later generations. When they awoke, time itself had become part of the lesson.

The account shows that unseen protection may accompany the faithful in narrow places.`
  ),

  entry(
    'stories',
    'gita',
    'Bhagavad Gita, Ch. 1',
    `As Arjuna looked across the battlefield of Kurukshetra, he did not see faceless enemies. He saw teachers, elders, cousins, and friends standing on both sides.

The sight shattered his courage. His limbs trembled and his famous bow felt too heavy to hold.

The Gita begins not with certainty, but with a moral collapse in the middle of duty.`
  ),
  entry(
    'stories',
    'gita',
    'Bhagavad Gita, Ch. 1-2',
    `Arjuna argued that victory could not justify the destruction of kinship, tradition, and social order. A kingdom gained through such bloodshed felt poisoned before it was won.

Unable to resolve the conflict, he sat down in the chariot and refused to fight. At last he turned to Krishna not as an equal but as a disciple asking for guidance.

That surrender of pride opens the dialogue.`
  ),
  entry(
    'stories',
    'gita',
    'Bhagavad Gita, Ch. 2',
    `Krishna answered Arjuna by shifting the ground beneath his grief. The wise, he said, do not mourn for the living or the dead because the true self is never destroyed.

Bodies pass, but the atman does not burn, drown, break, or fade. By reframing life through the eternal, Krishna begins to loosen Arjuna's despair.

The teaching does not erase pain, but it transforms the horizon around it.`
  ),
  entry(
    'stories',
    'gita',
    'Bhagavad Gita, Ch. 2',
    `Krishna then spoke to Arjuna as a warrior with a duty bound to justice. For a kshatriya, a righteous battle is not private ambition but moral obligation.

If Arjuna fled, he would abandon both honor and responsibility. Krishna urged him to meet gain and loss, pleasure and pain, with balance.

Action must be anchored in duty rather than emotion alone.`
  ),
  entry(
    'stories',
    'gita',
    'Bhagavad Gita, Ch. 2',
    `One of Krishna's clearest teachings is that a person has claim over action, but not over its fruits. Anxiety about outcome cannot be allowed to rule the work itself.

This frees Arjuna from two traps at once: acting only for reward, or refusing to act out of fear of failure.

The lesson turns discipline into a path of inner freedom.`
  ),
  entry(
    'stories',
    'gita',
    'Bhagavad Gita, Ch. 2',
    `Arjuna asked what a person of steady wisdom looks like in everyday life. Krishna described one who is not dragged around by craving, anger, or fear.

Such a person moves through the world without being possessed by it. Like the ocean receiving many rivers yet remaining full, the wise remain calm amid constant inflow.

It is a portrait of maturity measured by inward stability.`
  ),
  entry(
    'stories',
    'gita',
    'Bhagavad Gita, Ch. 3',
    `Arjuna wondered whether renouncing action might be better than engaging in painful duty. Krishna replied that no one can truly remain without action, because life itself is movement.

What matters is motive. Work done as sacrifice, service, and example does not bind in the same way as work done from grasping desire.

The answer honors responsibility over passivity.`
  ),
  entry(
    'stories',
    'gita',
    'Bhagavad Gita, Ch. 4',
    `Krishna revealed that when righteousness declines and disorder rises, the Divine takes form in the world. He appears to protect the good and restore dharma.

This changes the tone of the conversation. Arjuna realizes he is hearing not only a friend and charioteer, but the eternal Lord speaking within history.

The battlefield becomes a place of revelation.`
  ),
  entry(
    'stories',
    'gita',
    'Bhagavad Gita, Ch. 4',
    `Krishna explains that true knowledge is not gained through pride or argument alone. It is approached through humility, sincere questioning, and service to those who see clearly.

As insight awakens, confusion begins to fall away. A divided world can be seen again in deeper unity.

Learning here is not accumulation, but transformation.`
  ),
  entry(
    'stories',
    'gita',
    'Bhagavad Gita, Ch. 6',
    `Krishna teaches meditation with images of moderation, posture, and repeated inner return. The mind is to be gathered back from distraction again and again.

Arjuna objects that the mind seems as hard to master as the wind. Krishna agrees that it is difficult, yet insists that practice and detachment can steady it.

The exchange is strikingly honest about spiritual difficulty.`
  ),
  entry(
    'stories',
    'gita',
    'Bhagavad Gita, Ch. 6',
    `Arjuna fears that a seeker who fails in yoga might lose both worldly footing and spiritual progress. Krishna answers with reassurance rather than threat.

No sincere effort is wasted, he says. The path may pause, but its momentum is not erased.

The teaching makes spiritual life generous without making it casual.`
  ),
  entry(
    'stories',
    'gita',
    'Bhagavad Gita, Ch. 7 and 9',
    `Krishna invites Arjuna to see the Divine not only in lofty worship, but in the taste of water, the light of the sun and moon, and the strength free from selfish desire.

The world becomes transparent to meaning. Ordinary things become reminders rather than distractions.

The teaching widens devotion into perception.`
  ),
  entry(
    'stories',
    'gita',
    'Bhagavad Gita, Ch. 10',
    `To help Arjuna meditate, Krishna names his highest manifestations among mountains, rivers, sages, powers, and virtues. The catalog is not a limit but a training of attention.

Beauty, excellence, brilliance, and authority are all recast as rays from one limitless source.

The chapter teaches reverence through recognition.`
  ),
  entry(
    'stories',
    'gita',
    'Bhagavad Gita, Ch. 11',
    `Arjuna asks to see Krishna's true cosmic form, and divine sight is granted. What follows is dazzling and terrifying, filled with countless faces, lights, and weapons.

He also sees time devouring armies like rivers rushing to the sea. The battle's outcome appears already held within a vaster order.

Wonder and dread meet in the same vision.`
  ),
  entry(
    'stories',
    'gita',
    'Bhagavad Gita, Ch. 18',
    `Near the end, Krishna gathers the teaching into a final call toward refuge and surrender. The deepest resolution is not control, but trust.

Arjuna answers that his delusion is gone and that he will act according to Krishna's word. The bow that had fallen can now be lifted again.

The Gita closes with clarity born from transformed vision, not simplified circumstance.`
  ),

  entry('advice', 'bible', 'Bible, Proverbs', 'Trust in the LORD with all thine heart; and lean not unto thine own understanding.'),
  entry('advice', 'bible', 'Bible, Proverbs', 'Keep thy heart with all diligence; for out of it are the issues of life.'),
  entry('advice', 'bible', 'Bible, Proverbs', 'Hearken unto counsel if thou wouldst be wise.'),
  entry('advice', 'bible', 'Bible, Proverbs', 'A soft answer turneth away wrath.'),
  entry('advice', 'bible', 'Bible, Proverbs', 'A merry heart doeth good like a medicine.'),
  entry('advice', 'bible', 'Bible, Proverbs', 'Death and life are in the power of the tongue.'),
  entry('advice', 'bible', 'Bible, Proverbs', 'Train up a child in the way he should go.'),
  entry('advice', 'bible', 'Bible, Proverbs', 'Iron sharpeneth iron; so a man sharpeneth the countenance of his friend.'),
  entry('advice', 'bible', 'Bible, Proverbs', 'Whoso confesseth and forsaketh his sins shall have mercy.'),
  entry('advice', 'bible', 'Bible, Proverbs', 'Whoso putteth his trust in the LORD shall be safe.'),
  entry('advice', 'bible', 'Bible, Matthew', 'Love your enemies, bless them that curse you, and pray for them which despitefully use you.'),
  entry('advice', 'bible', 'Bible, Matthew', 'Forgive men their trespasses, and your heavenly Father will also forgive you.'),
  entry('advice', 'bible', 'Bible, Matthew', 'Seek ye first the kingdom of God, and his righteousness.'),
  entry('advice', 'bible', 'Bible, Romans', 'Be not overcome of evil, but overcome evil with good.'),
  entry('advice', 'bible', 'Bible, James', 'If any of you lack wisdom, let him ask of God.'),

  entry('advice', 'quran', 'Quran, Al-Baqarah', 'Spend for the cause of Allah, and be not cast by your own hands to ruin.'),
  entry('advice', 'quran', 'Quran, Al-Baqarah', 'Have a care for cleanness; Allah loveth those who turn unto Him and those who keep clean.'),
  entry('advice', 'quran', 'Quran, Al Imran', 'Observe your duty to Allah with right observance.'),
  entry('advice', 'quran', 'Quran, Al Imran', 'Hold fast, all of you together, to the cable of Allah, and do not separate.'),
  entry('advice', 'quran', "Quran, An-Nisa'", 'Show kindness to parents, relatives, orphans, the needy, neighbors, and travelers.'),
  entry('advice', 'quran', "Quran, Al-Ma'idah", 'Help one another unto righteousness and pious duty, not unto sin and transgression.'),
  entry('advice', 'quran', 'Quran, An-Nahl', 'Allah enjoineth justice and kindness, and giving to kinsfolk.'),
  entry('advice', 'quran', 'Quran, Al-Isra', 'Do not squander wealth wastefully.'),
  entry('advice', 'quran', 'Quran, Al-Isra', 'Tell My bondmen to speak that which is kindlier.'),
  entry('advice', 'quran', 'Quran, Al-Furqan', 'Walk upon the earth modestly, and answer foolish provocation with peace.'),
  entry('advice', 'quran', 'Quran, Al-Ankabut', 'Strive in the path of Allah, and trust that guidance meets those who do good.'),
  entry('advice', 'quran', 'Quran, Luqman', 'Establish worship, enjoin kindness, forbid iniquity, and persevere whatever may befall thee.'),
  entry('advice', 'quran', 'Quran, Luqman', 'Turn not thy cheek in scorn toward folk, nor walk proudly in the land.'),
  entry('advice', 'quran', 'Quran, Al-Hujurat', 'Shun suspicion, spying, and backbiting.'),
  entry('advice', 'quran', "Quran, Al-'Asr", 'Build life on faith, good works, truth, and endurance.'),

  entry('advice', 'gita', 'Bhagavad Gita, Ch. 2', 'Do not collapse into weakness when duty calls; rise and face the work before you.'),
  entry('advice', 'gita', 'Bhagavad Gita, Ch. 2', 'Bear heat and cold, sorrow and joy, as passing conditions rather than final truths.'),
  entry('advice', 'gita', 'Bhagavad Gita, Ch. 2', 'Act rightly without making the reward your motive.'),
  entry('advice', 'gita', 'Bhagavad Gita, Ch. 3', 'Do your task instead of hiding in passivity; honest action is better than idleness.'),
  entry('advice', 'gita', 'Bhagavad Gita, Ch. 3', 'Prefer your own duty, even imperfectly done, to someone else\'s role performed well.'),
  entry('advice', 'gita', 'Bhagavad Gita, Ch. 3', 'Restrain desire before it clouds judgment.'),
  entry('advice', 'gita', 'Bhagavad Gita, Ch. 6', 'Lift yourself through self-mastery; do not let the undisciplined self become your enemy.'),
  entry('advice', 'gita', 'Bhagavad Gita, Ch. 6', 'Practice moderation in eating, sleeping, resting, and activity.'),
  entry('advice', 'gita', 'Bhagavad Gita, Ch. 6', 'When the mind wanders, patiently bring it back again and again.'),
  entry('advice', 'gita', 'Bhagavad Gita, Ch. 6', 'See one life in all beings and cultivate equal regard toward friend and stranger alike.'),
  entry('advice', 'gita', 'Bhagavad Gita, Ch. 9', 'Offer even small things with sincerity; devotion matters more than grandeur.'),
  entry('advice', 'gita', 'Bhagavad Gita, Ch. 9', 'Turn daily acts such as eating, giving, and praying into offerings of devotion.'),
  entry('advice', 'gita', 'Bhagavad Gita, Ch. 12', 'If contemplation feels too hard, begin with service, work, and surrender of results.'),
  entry('advice', 'gita', 'Bhagavad Gita, Ch. 12', 'Cultivate compassion, humility, patience, steadiness, and freedom from hostility.'),
  entry('advice', 'gita', 'Bhagavad Gita, Ch. 18', 'Renounce attachment to outcomes, not the responsibility to do what is right.'),
]

export const allCategories = Object.keys(categoryMeta)
export const categoryContent = allCategories.reduce((accumulator, category) => {
  accumulator[category] = contentPool.filter((item) => item.category === category)
  return accumulator
}, {})
