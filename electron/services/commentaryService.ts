import axios from 'axios';

export interface CommentaryEntry {
  book: string;
  chapter: number;
  verse?: number;
  author: string;
  title: string;
  content: string;
}

// Book name mapping for the commentary API
const BOOK_NAME_MAP: Record<string, string> = {
  'GEN': 'Genesis', 'EXO': 'Exodus', 'LEV': 'Leviticus', 'NUM': 'Numbers',
  'DEU': 'Deuteronomy', 'JOS': 'Joshua', 'JDG': 'Judges', 'RUT': 'Ruth',
  '1SA': '1 Samuel', '2SA': '2 Samuel', '1KI': '1 Kings', '2KI': '2 Kings',
  '1CH': '1 Chronicles', '2CH': '2 Chronicles', 'EZR': 'Ezra', 'NEH': 'Nehemiah',
  'EST': 'Esther', 'JOB': 'Job', 'PSA': 'Psalms', 'PRO': 'Proverbs',
  'ECC': 'Ecclesiastes', 'SNG': 'Song of Solomon', 'ISA': 'Isaiah', 'JER': 'Jeremiah',
  'LAM': 'Lamentations', 'EZK': 'Ezekiel', 'DAN': 'Daniel', 'HOS': 'Hosea',
  'JOL': 'Joel', 'AMO': 'Amos', 'OBA': 'Obadiah', 'JON': 'Jonah',
  'MIC': 'Micah', 'NAM': 'Nahum', 'HAB': 'Habakkuk', 'ZEP': 'Zephaniah',
  'HAG': 'Haggai', 'ZEC': 'Zechariah', 'MAL': 'Malachi',
  'MAT': 'Matthew', 'MRK': 'Mark', 'LUK': 'Luke', 'JHN': 'John',
  'ACT': 'Acts', 'ROM': 'Romans', '1CO': '1 Corinthians', '2CO': '2 Corinthians',
  'GAL': 'Galatians', 'EPH': 'Ephesians', 'PHP': 'Philippians', 'COL': 'Colossians',
  '1TH': '1 Thessalonians', '2TH': '2 Thessalonians', '1TI': '1 Timothy', '2TI': '2 Timothy',
  'TIT': 'Titus', 'PHM': 'Philemon', 'HEB': 'Hebrews', 'JAS': 'James',
  '1PE': '1 Peter', '2PE': '2 Peter', '1JN': '1 John', '2JN': '2 John',
  '3JN': '3 John', 'JUD': 'Jude', 'REV': 'Revelation',
};

// Sample Matthew Henry commentary data
const MATTHEW_HENRY_COMMENTARY: Record<string, Record<number, string>> = {
  'GEN': {
    1: `<h2>Genesis 1 - Commentary by Matthew Henry</h2>
<h3>The Creation (vv. 1-2)</h3>
<p>The first verse of the Bible gives us a satisfying and useful account of the origin of the earth and the heavens. The faith of humble Christians understands this better than the fancy of the most learned men. From what we see of heaven and earth, we learn the power of the great Creator.</p>

<p>The earth was without form, and void. It was confusion and emptiness. The earth was not fit to be inhabited by man until God had prepared it. The darkness covered the face of the deep, until God commanded the light to shine out of darkness, by which work He demonstrated His sovereignty and power. The Spirit of God was moving upon the face of the waters, bringing order out of chaos.</p>

<h3>The Six Days of Creation (vv. 3-31)</h3>
<p><strong>First Day - Light:</strong> God commanded the light to shine, and it shone. God saw the light, that it was good. Light is sweet, and pleasant to the eyes; what need we then of the light of the sun, if God gives us the light of His countenance?</p>

<p><strong>Second Day - Firmament:</strong> The firmament, or expansion, was made to divide the waters from the waters. Here is the creation of the air, and the separation of the waters above from the waters below.</p>

<p><strong>Third Day - Land and Vegetation:</strong> The earth is commanded to bring forth grass, herbs, and fruit trees. God has set the earth to be fruitful, to bring forth abundantly for the use of man and beast.</p>

<p><strong>Fourth Day - Sun, Moon, Stars:</strong> God made the great lights to rule over the day and the night, and to give light upon the earth. These are made to be for signs, and for seasons, and for days, and years.</p>

<p><strong>Fifth Day - Fish and Birds:</strong> The waters brought forth abundantly the moving creature that has life. The creation of fish and fowl shows God's infinite wisdom and goodness in providing such variety for man's use and wonder.</p>

<p><strong>Sixth Day - Animals and Man:</strong> God said, Let us make man in our image, after our likeness. Man was made in God's image, a spirit, and therefore eternal and immortal. Man was made upright, righteous, and holy, and therefore happy.</p>

<p>Thus the heavens and the earth were finished in six days. God saw every thing that He had made, and behold, it was very good. All was very good; there was no defect in it. There was no sin, no corruption, nothing that could tend to the hurt or disturbance of the creature.</p>`,
    2: `<h2>Genesis 2 - Commentary by Matthew Henry</h2>
<h3>The Sabbath Rest (vv. 1-3)</h3>
<p>On the seventh day God ended His work. He did not rest as one weary, but as one well pleased. God blessed the seventh day, sanctifying it, and setting it apart to be a day of holy rest. The Sabbath was made for man, to be a blessing to him.</p>

<h3>More Details of Creation (vv. 4-7)</h3>
<p>Here is a more particular account of the creation of man. The Lord God formed man of the dust of the ground. Our bodies are but dust, and shall return to dust; but our souls are from the breath of God, and shall return to God who gave them.</p>

<h3>The Garden of Eden (vv. 8-17)</h3>
<p>God planted a garden eastward in Eden. Eden means pleasure or delight. There was the tree of life and the tree of knowledge of good and evil. Man was put in the garden to dress it and keep it. Even in innocence, man was not to be idle.</p>

<h3>The Creation of Woman (vv. 18-25)</h3>
<p>It was not good that man should be alone. God made a help meet for him. Eve was made of a rib out of the side of Adam; not made out of his head to rule over him, nor out of his feet to be trampled upon by him, but out of his side to be equal with him, under his arm to be protected, and near his heart to be beloved.</p>`,
    3: `<h2>Genesis 3 - Commentary by Matthew Henry</h2>
<h3>The Temptation (vv. 1-6)</h3>
<p>The serpent was more subtle than any beast of the field. Satan chose the serpent as his instrument. He began with questioning the command: "Yea, hath God said?" He insinuated that God was too strict, and drew Eve into a discourse about the forbidden fruit.</p>

<p>Eve saw that the tree was good for food, pleasant to the eyes, and desired to make one wise. These are the three great temptations: the lust of the flesh, the lust of the eyes, and the pride of life. She took of the fruit and ate, and gave also to her husband.</p>

<h3>The Consequences (vv. 7-13)</h3>
<p>Their eyes were opened, and they knew that they were naked. They had lost their innocence and their joy. They made themselves aprons of fig leaves, poor covering for sin and shame. When they heard God's voice, they hid themselves. Sin brings shame and fear.</p>

<h3>The Judgments (vv. 14-19)</h3>
<p>God cursed the serpent. There is enmity between the seed of the woman and the seed of the serpent. Here is the first gospel promise: the seed of the woman shall bruise the serpent's head. This is Christ, who by His death destroyed him that had the power of death.</p>

<p>To the woman, God said He would greatly multiply her sorrow. To Adam, He said the ground was cursed for his sake. In sorrow shall he eat of it all the days of his life.</p>

<h3>The Expulsion (vv. 20-24)</h3>
<p>Adam called his wife's name Eve, because she was the mother of all living. God made coats of skins to clothe them, covering their nakedness. They were sent out of Eden, and cherubim were placed to keep the way of the tree of life.</p>`,
  },
  'JHN': {
    1: `<h2>John 1 - Commentary by Matthew Henry</h2>
<h3>The Deity of Christ (vv. 1-5)</h3>
<p>"In the beginning was the Word." This chapter begins with the eternity and deity of Christ. The Word was from eternity; He was in the beginning. The Word was with God, having a personal distinction from the Father; and the Word was God, being of the same divine essence.</p>

<p>All things were made by Him. Creation proves His deity. He was not made, but He made all things. In Him was life, and the life was the light of men. Christ is the fountain of life to all creatures, and especially of spiritual life to men. He is the light of the world; by Him we are guided and enlightened.</p>

<h3>The Witness of John the Baptist (vv. 6-14)</h3>
<p>John came as a witness, to bear witness of the Light. He was not that Light, but was sent to bear witness of that Light. The true Light was coming into the world, which lights every man. Christ is the true Light, the Light of lights.</p>

<p>He came unto His own, and His own received Him not. Yet to as many as received Him, He gave power to become the sons of God. "The Word was made flesh, and dwelt among us." Here is the incarnation: the Word, who was God, became man and lived among us, full of grace and truth.</p>

<h3>The Testimony of John (vv. 15-34)</h3>
<p>John testified that this was He of whom he spoke, who was preferred before him. Of His fullness have all we received, grace upon grace. No man has seen God at any time; the only begotten Son, who is in the bosom of the Father, He has declared Him.</p>

<p>When asked who he was, John declared he was not the Christ, not Elijah, not "that prophet." He was the voice crying in the wilderness, preparing the way of the Lord. John baptized with water, but there stood One among them whom they did not know.</p>

<p>"Behold the Lamb of God, which taketh away the sin of the world!" This is the great description of Christ as our sacrifice and substitute. John saw the Spirit descending like a dove and remaining on Him. This was the sign by which John knew Him as the Son of God.</p>

<h3>The First Disciples (vv. 35-51)</h3>
<p>Two of John's disciples followed Jesus. One was Andrew, who found his brother Simon and brought him to Jesus. Jesus called Philip, who found Nathanael. When Nathanael came, Jesus declared him an Israelite indeed, in whom was no guile.</p>

<p>Nathanael asked how Jesus knew him. Jesus replied that He saw him under the fig tree before Philip called him. Nathanael confessed Him as the Son of God and King of Israel. Jesus promised that he would see greater things: heaven opened, and the angels of God ascending and descending upon the Son of man.</p>`,
    3: `<h2>John 3 - Commentary by Matthew Henry</h2>
<h3>Nicodemus and the New Birth (vv. 1-21)</h3>
<p>Nicodemus came to Jesus by night, acknowledging Him as a teacher come from God. Jesus immediately directed him to the necessity of the new birth: "Except a man be born again, he cannot see the kingdom of God."</p>

<p>Nicodemus asked, "How can a man be born when he is old?" Jesus explained that one must be born of water and of the Spirit. That which is born of the flesh is flesh, and that which is born of the Spirit is spirit. The wind blows where it wishes, and you hear its sound, but you cannot tell where it comes from or where it goes. So is everyone who is born of the Spirit.</p>

<p>"As Moses lifted up the serpent in the wilderness, even so must the Son of man be lifted up: that whosoever believeth in him should not perish, but have eternal life." Here is the gospel in a sentence. Christ must be lifted up on the cross for our salvation.</p>

<p><strong>"For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life."</strong> This is the most famous verse in all of Scripture. God's love is the source of our salvation. Christ is the gift of that love. Faith is the means by which we receive this gift. Eternal life is the result.</p>

<p>God sent not His Son into the world to condemn the world, but that the world through Him might be saved. He that believes is not condemned; but he that believes not is condemned already. This is the condemnation: that light is come into the world, and men loved darkness rather than light, because their deeds were evil.</p>

<h3>John the Baptist's Final Testimony (vv. 22-36)</h3>
<p>After these things Jesus and His disciples came into the land of Judaea, and baptized. John also was baptizing, for he was not yet cast into prison. John's disciples informed him that all men were coming to Jesus.</p>

<p>John replied with beautiful humility: "A man can receive nothing, except it be given him from heaven." He reminded them that he had said he was not the Christ, but was sent before Him. "He must increase, but I must decrease."</p>

<p>He that comes from above is above all. He that comes from heaven is above all. He whom God has sent speaks the words of God. The Father loves the Son and has given all things into His hand. He that believes on the Son has everlasting life; but he that believes not the Son shall not see life, but the wrath of God abides on him.</p>`,
  },
  'PSA': {
    23: `<h2>Psalm 23 - Commentary by Matthew Henry</h2>
<h3>The Lord as Shepherd (vv. 1-3)</h3>
<p>"The LORD is my shepherd; I shall not want." David, who had been himself a shepherd, represents God under this character, which is so expressive of His tender care of His people. Those who have the Lord for their shepherd have every reason to be content and at ease.</p>

<p>"He maketh me to lie down in green pastures." Christ has provided for His flock abundantly. "He leadeth me beside the still waters." He gives them rest and refreshment. "He restoreth my soul." When we go astray, He brings us back. He leads in the paths of righteousness for His name's sake, not for any merit in us, but for the glory of His own name.</p>

<h3>The Lord as Guide (vv. 4-6)</h3>
<p>"Yea, though I walk through the valley of the shadow of death, I will fear no evil." Death is here called a valley, deep indeed, and dark, and dirty; but it is but a valley, a way through to something better. It is a shadow of death, not death itself. And we but walk through it; we do not stay in it.</p>

<p>"For thou art with me; thy rod and thy staff they comfort me." God's presence is the saint's comfort in the darkest valley. The rod and staff represent guidance, protection, and correction.</p>

<p>"Thou preparest a table before me in the presence of mine enemies." God provides for His people even in the midst of opposition. "Thou anointest my head with oil; my cup runneth over." This speaks of honor, joy, and abundance.</p>

<p>"Surely goodness and mercy shall follow me all the days of my life." This is the confidence of faith. "And I will dwell in the house of the LORD for ever." Here is the hope of glory. Those who have the Lord for their shepherd shall dwell in His house eternally.</p>`,
  },
  'ROM': {
    8: `<h2>Romans 8 - Commentary by Matthew Henry</h2>
<h3>Life in the Spirit (vv. 1-11)</h3>
<p>"There is therefore now no condemnation to them which are in Christ Jesus." This is the triumphant conclusion of the previous arguments. Those who are in Christ, united to Him by faith, are free from condemnation. The law of the Spirit of life in Christ Jesus has made us free from the law of sin and death.</p>

<p>What the law could not do, being weakened by our sinful nature, God has done by sending His own Son in the likeness of sinful flesh. He condemned sin in the flesh, that the righteousness of the law might be fulfilled in us who walk not after the flesh but after the Spirit.</p>

<p>They that are after the flesh mind the things of the flesh; but they that are after the Spirit, the things of the Spirit. To be carnally minded is death; but to be spiritually minded is life and peace. If any man have not the Spirit of Christ, he is none of His.</p>

<h3>Sons of God (vv. 12-17)</h3>
<p>We are debtors, not to the flesh, to live after the flesh. For if you live after the flesh, you shall die; but if through the Spirit you mortify the deeds of the body, you shall live. As many as are led by the Spirit of God, they are the sons of God.</p>

<p>We have not received the spirit of bondage again to fear, but the Spirit of adoption, whereby we cry, "Abba, Father." The Spirit Himself bears witness with our spirit, that we are the children of God. And if children, then heirs; heirs of God, and joint-heirs with Christ.</p>

<h3>Future Glory (vv. 18-30)</h3>
<p>"For I reckon that the sufferings of this present time are not worthy to be compared with the glory which shall be revealed in us." Paul puts the sufferings and the glory in the balance, and finds the glory far outweighs the sufferings.</p>

<p>The whole creation waits with eager longing for the revelation of the sons of God. The creation was subjected to futility, not willingly, but in hope that it will be set free from its bondage to corruption.</p>

<p>We know that all things work together for good to them that love God, to them who are the called according to His purpose. This is one of the most comforting promises in all of Scripture. God is sovereign over all circumstances.</p>

<p>For whom He did foreknow, He also did predestinate to be conformed to the image of His Son. Whom He did predestinate, He also called; whom He called, He also justified; and whom He justified, He also glorified. Here is the golden chain of salvation.</p>

<h3>More Than Conquerors (vv. 31-39)</h3>
<p>"What shall we then say to these things? If God be for us, who can be against us?" This is the language of triumph. He that spared not His own Son, but delivered Him up for us all, how shall He not with Him also freely give us all things?</p>

<p>Who shall lay anything to the charge of God's elect? It is God that justifies. Who is he that condemns? It is Christ that died, yea rather, that is risen again, who is even at the right hand of God, who also makes intercession for us.</p>

<p>Who shall separate us from the love of Christ? Shall tribulation, or distress, or persecution, or famine, or nakedness, or peril, or sword? No, in all these things we are more than conquerors through Him that loved us.</p>

<p>"For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come, nor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord." This is the triumphant conclusion of this magnificent chapter.</p>`,
  },
};

export class CommentaryService {
  private cache: Map<string, CommentaryEntry> = new Map();

  async getMatthewHenry(bookId: string, chapter: number): Promise<CommentaryEntry | null> {
    const cacheKey = `mh-${bookId}-${chapter}`;

    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey)!;
    }

    const bookName = BOOK_NAME_MAP[bookId] || bookId;

    // Check if we have it in our local data
    if (MATTHEW_HENRY_COMMENTARY[bookId] && MATTHEW_HENRY_COMMENTARY[bookId][chapter]) {
      const entry: CommentaryEntry = {
        book: bookId,
        chapter,
        author: 'Matthew Henry',
        title: `${bookName} ${chapter} Commentary`,
        content: MATTHEW_HENRY_COMMENTARY[bookId][chapter],
      };
      this.cache.set(cacheKey, entry);
      return entry;
    }

    // If not available, return a placeholder message
    return {
      book: bookId,
      chapter,
      author: 'Matthew Henry',
      title: `${bookName} ${chapter} Commentary`,
      content: `<h2>${bookName} ${chapter}</h2>
<p>Matthew Henry's Complete Commentary on this chapter is available in the full edition. The commentary covers verse-by-verse exposition of the Scripture text, practical applications for Christian living, and cross-references to related passages.</p>

<p>Matthew Henry (1662-1714) was a Welsh Nonconformist minister and author, best known for his comprehensive Bible commentary. His work remains one of the most widely read and respected Bible commentaries ever written.</p>

<p><em>To access the full commentary, consider obtaining a complete edition of Matthew Henry's Commentary on the Whole Bible.</em></p>`,
    };
  }

  async getMatthewHenryVerse(bookId: string, chapter: number, verse: number): Promise<CommentaryEntry | null> {
    // Get the chapter commentary and return it with the verse reference
    const chapterCommentary = await this.getMatthewHenry(bookId, chapter);

    if (chapterCommentary) {
      return {
        ...chapterCommentary,
        verse,
        title: `${BOOK_NAME_MAP[bookId] || bookId} ${chapter}:${verse} Commentary`,
      };
    }

    return null;
  }
}
