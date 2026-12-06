// CAROL TRAINER - SONG BOOK - V3 (Script SB-3, Dec 5 2026; V3: 7 more carols, each checked note by note against a public-domain transcription: Patapan, Ding Dong Merrily on High, I Saw Three Ships, O Little Town of Bethlehem, Go Tell It on the Mountain, What Child Is This, The Huron Carol; V2: 6 more carols, each checked note by note against a public-domain transcription: O Come All Ye Faithful, We Three Kings, God Rest Ye Merry Gentlemen, Away in a Manger (Murray), Angels We Have Heard on High, Jolly Old Saint Nicholas)
// Shared by /music/carols/ (and anything else that needs these melodies).
// Every melody and every lyric here is public domain: traditional carols, and classical pieces by composers who died
// long ago (Beethoven d.1827, Mozart d.1791, Petzold d.1733). English carol texts are pre-1929 (dates beside each).
// Melodies are simplified to one line and typed in by hand (no outside sheet music copied).
//
// FORMAT
//   s: notes "NAME:BEATS"  e.g. E4:1  F#4:.5   R:1 = rest.  Written at singing pitch (middle C = C4).
//   l: lyrics, one token per NOTE (rests get none). "Jin-" = syllable that joins the next one, "_" = the same
//      syllable held over another note (a slur). Leave l out for songs with no words.
//   g: 'carol' | 'classic'
(function () {
  const SONGS = [
    { g: 'carol', n: 'Jingle Bells', by: 'James Lord Pierpont, 1857', bpm: 120,
      s: 'E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2 E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 G4:1 G4:1 F4:1 D4:1 C4:4',
      l: 'Jin- gle bells, jin- gle bells, jin- gle all the way! Oh what fun it is to ride in a one- horse o- pen sleigh, hey! Jin- gle bells, jin- gle bells, jin- gle all the way! Oh what fun it is to ride in a one- horse o- pen sleigh!' },
    { g: 'carol', n: 'Silent Night', by: 'Franz Gruber, 1818 (English: J. F. Young, 1859)', bpm: 95,
      s: 'G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:6',
      l: 'Si- lent night, _ ho- ly night, _ All is calm, all is bright, \'Round yon vir- gin moth- er and child, _ Ho- ly in- fant so ten- der and mild, Sleep in heav- en- ly peace, _ Sleep in heav- en- _ ly peace.' },
    { g: 'carol', n: 'Hark! The Herald Angels Sing', by: 'Felix Mendelssohn, 1840 (words: Charles Wesley, 1739)', bpm: 100,
      s: 'G3:1 C4:1 C4:1.5 B3:.5 C4:1 E4:1 E4:1 D4:1 G4:1 G4:1 G4:1.5 F4:.5 E4:1 D4:1 E4:2 G3:1 C4:1 C4:1.5 B3:.5 C4:1 E4:1 E4:1 D4:1 G4:1 D4:1 D4:1.5 B3:.5 B3:1 A3:1 G3:2 G4:1 G4:1 G4:1 C4:1 F4:1 E4:1 E4:1 D4:1 G4:1 G4:1 G4:1 C4:1 F4:1 E4:1 E4:1 D4:1 A4:1 A4:1 A4:1.5 G4:.5 F4:1 E4:1 F4:2 D4:1 E4:1 F4:1.5 G4:.5 C4:1 C4:1 D4:2 A4:1 A4:1 A4:1.5 G4:.5 F4:1 E4:1 F4:2 D4:1 E4:1 F4:1.5 G4:.5 C4:1 C4:1 D4:2 C4:3',
      l: 'Hark! the her- ald an- gels sing _ "Glo- ry to the new- born King; Peace on earth and mer- cy mild, _ God and sin- ners rec- on- ciled!" Joy- ful, all ye na- tions, rise, _ Join the tri- umph of the skies; _ With th\'an- gel- ic host pro- claim, "Christ is born in Beth- le- hem!" Hark! the her- ald an- gels sing, "Glo- ry to the new- born King!" _' },
    { g: 'carol', n: 'Joy to the World', by: 'Lowell Mason, 1839 (words: Isaac Watts, 1719)', bpm: 100,
      s: 'C5:2 B4:1.5 A4:.5 G4:3 F4:1 E4:2 D4:2 C4:3 G4:1 A4:3 A4:1 B4:3 B4:1 C5:3 C5:1 C5:1 B4:1 A4:1 G4:1 G4:1.5 F4:.5 E4:1 C5:1 C5:1 B4:1 A4:1 G4:1 G4:1.5 F4:.5 E4:1 E4:1 E4:1 E4:1 E4:1 E4:.5 F4:.5 G4:3 F4:.5 E4:.5 D4:1 D4:1 D4:1 D4:.5 E4:.5 F4:3 E4:.5 D4:.5 C4:1 C5:2 A4:1 G4:1.5 F4:.5 E4:1 F4:1 E4:2 D4:2 C4:4',
      l: 'Joy to the world! the Lord is come; Let earth re- ceive her King; Let ev- ery heart pre- pare Him room, And heav- en and na- ture _ sing, And heav- en and na- ture sing, And _ heav- en and na- ture sing, And _ heav\'n, and heav- en, and _ na- ture _ sing.' },
    { g: 'carol', n: 'We Wish You a Merry Christmas', by: 'Traditional English', bpm: 120,
      s: 'G4:1 C5:1 C5:.5 D5:.5 C5:.5 B4:.5 A4:1 A4:1 A4:1 D5:1 D5:.5 E5:.5 D5:.5 C5:.5 B4:1 G4:1 G4:1 E5:1 E5:.5 F5:.5 E5:.5 D5:.5 C5:1 A4:1 G4:.5 G4:.5 A4:1 D5:1 B4:1 C5:3',
      l: 'We wish you a mer- ry Christ- mas, We wish you a mer- ry Christ- mas, We wish you a mer- ry Christ- mas, And a hap- py New Year!' },
    { g: 'carol', n: 'Deck the Halls', by: 'Traditional Welsh (English words 1862)', bpm: 110,
      s: 'G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:1 B3:1 C4:2 G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:1 B3:1 C4:2 D4:1.5 E4:.5 F4:1 D4:1 E4:1.5 F4:.5 G4:1 D4:1 E4:.5 F#4:.5 G4:1 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:2 G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 A4:.5 A4:.5 A4:.5 A4:.5 G4:1.5 F4:.5 E4:1 D4:1 C4:2',
      l: 'Deck the halls with boughs of hol- ly, Fa la la la la, la la la la! \'Tis the sea- son to be jol- ly, Fa la la la la, la la la la! Don we now our gay ap- par- el, Fa la la, la la la, la la la. Troll the an- cient Yule- tide car- ol, Fa la la la la, la la la la!' },
    { g: 'carol', n: 'O Christmas Tree', by: 'Traditional German (English words, traditional)', bpm: 90,
      s: 'G3:1 C4:.75 C4:.25 C4:1.5 D4:.5 E4:.75 E4:.25 E4:1.5 E4:.5 D4:.5 E4:.5 F4:1 B3:1 D4:1 C4:2 G4:.5 G4:.5 E4:.5 A4:1.5 G4:.5 G4:.5 F4:.5 F4:1.5 F4:.5 F4:.5 D4:.5 G4:1.5 F4:.5 F4:.5 E4:.5 E4:1 G3:1 C4:.75 C4:.25 C4:1.5 D4:.5 E4:.75 E4:.25 E4:1.5 E4:.5 D4:.5 E4:.5 F4:1 B3:1 D4:1 C4:3',
      l: 'O Christ- mas Tree, O Christ- mas Tree, How love- ly are thy branch- es! Not on- ly green when sum- mer\'s here, But al- so when \'tis cold and drear. O Christ- mas Tree, O Christ- mas Tree, How love- ly are thy branch- es!' },
    { g: 'carol', n: 'Good King Wenceslas', by: 'Traditional (words: J. M. Neale, 1853)', bpm: 110,
      s: 'C4:1 C4:1 C4:1 D4:1 C4:1 C4:1 G3:2 A3:1 G3:1 A3:1 B3:1 C4:2 C4:2 C4:1 C4:1 C4:1 D4:1 C4:1 C4:1 G3:2 A3:1 G3:1 A3:1 B3:1 C4:2 C4:2 G4:1 F4:1 E4:1 D4:1 E4:1 D4:1 C4:2 A3:1 G3:1 A3:1 B3:1 C4:2 C4:2 G3:1 G3:1 A3:1 B3:1 C4:1 C4:1 D4:2 G4:1 F4:1 E4:1 D4:1 C4:2 F4:2 C4:4',
      l: 'Good King Wen- ces- las looked out On the Feast of Ste- phen, When the snow lay round a- bout, Deep and crisp and e- ven; Bright- ly shone the moon that night, Though the frost was cru- el, When a poor man came in sight, Gath- er- ing win- ter fu- el.' },
    { g: 'carol', n: 'The First Noel', by: 'Traditional English (1823)', bpm: 110,
      s: 'E4:.5 D4:.5 C4:1.5 D4:.5 E4:.5 F4:.5 G4:2 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:2 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:1 A4:1 B4:1 C5:1 G4:1 F4:1 E4:2 E4:.5 D4:.5 C4:1.5 D4:.5 E4:.5 F4:.5 G4:2 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:2 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:1 A4:1 B4:1 C5:1 G4:1 F4:1 E4:2 E4:.5 D4:.5 C4:1.5 D4:.5 E4:.5 F4:.5 G4:2 C5:.5 B4:.5 A4:2 A4:1 G4:3 C5:1 B4:1 A4:1 G4:1 A4:1 B4:1 C5:1 G4:1 F4:1 E4:2',
      l: 'The first No- _ _ _ el, the _ an- gel did say, Was to cer- tain poor shep- herds in fields as they lay; In fields where _ _ _ they lay _ keep- ing their sheep, On a cold win- ter\'s night that _ was so _ deep. No- _ el, No- _ _ el, No- _ el, No- el, Born is the King _ _ of Is- ra- el.' },
    { g: 'carol', n: 'O Come, All Ye Faithful', by: 'John Francis Wade, about 1743 (English: Frederick Oakeley, 1841)', bpm: 100,
      s: 'G4:1 G4:2 D4:1 G4:1 A4:2 D4:2 B4:1 A4:1 B4:1 C5:1 B4:2 A4:1 G4:1 G4:2 F#4:1 E4:1 F#4:1 G4:1 A4:1 B4:1 F#4:2 E4:1.5 D4:.5 D4:4 D5:2 C5:1 B4:1 C5:2 B4:2 A4:1 B4:1 G4:1 A4:1 F#4:1.5 E4:.5 D4:1 B4:1 B4:1 A4:1 B4:1 C5:1 B4:2 A4:1 B4:1 B4:1 A4:1 B4:1 C5:1 B4:2 A4:1 B4:1 C5:1 B4:1 A4:1 G4:1 F#4:2 G4:1 C5:1 B4:2 A4:1.5 G4:.5 G4:3',
      l: 'O come, all ye faith- ful, joy- ful and tri- um- phant, O come ye, O come ye to Beth- _ le- _ hem; Come and be- hold Him, born the King of an- _ gels; O come, let us a- dore Him, O come, let us a- dore Him, O come, let us a- dore Him, Christ the Lord. _ _' },
    { g: 'carol', n: 'We Three Kings', by: 'John Henry Hopkins Jr., 1857', bpm: 100,
      s: 'B4:1 A4:.5 G4:1 E4:.5 F#4:.5 G4:.5 F#4:.5 E4:1.5 B4:1 A4:.5 G4:1 E4:.5 F#4:.5 G4:.5 F#4:.5 E4:1.5 G4:1 G4:.5 A4:1 A4:.5 B4:1 B4:.5 D5:.5 C5:.5 B4:.5 A4:.5 B4:.5 A4:.5 G4:1 F#4:.5 E4:1.5 F#4:1.5 A4:1.5 G4:1 G4:.5 G4:1 D4:.5 G4:1 E4:.5 G4:1.5 G4:1 G4:.5 G4:1 D4:.5 G4:1 E4:.5 G4:1.5 G4:1 G4:.5 A4:1 B4:.5 C5:1 B4:.5 A4:1 B4:.5 G4:1 G4:.5 G4:1 D4:.5 G4:1 E4:.5 G4:1.5',
      l: 'We three kings of O- ri- ent are, Bear- ing gifts we tra- verse a- far, Field and foun- tain, moor and moun- _ tain, Fol- low- ing yon- der star. O _ star of won- der, star of night, Star with roy- al beau- ty bright, West- ward lead- ing, still pro- ceed- ing, Guide us to thy per- fect light.' },
    { g: 'carol', n: 'God Rest Ye Merry, Gentlemen', by: 'Traditional English (printed 1833)', bpm: 110,
      s: 'E4:1 E4:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 E4:1 F#4:1 G4:1 A4:1 B4:3 E4:1 E4:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 E4:1 F#4:1 G4:1 A4:1 B4:3 B4:1 C5:1 A4:1 B4:1 C5:1 D5:1 E5:1 B4:1 A4:1 G4:1 E4:1 F#4:1 G4:1 A4:2 G4:1 A4:1 B4:2 C5:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:2 G4:.67 F#4:.67 E4:.66 A4:2 G4:1 A4:1 B4:1 C5:1 D5:1 E5:1 B4:1 A4:1 G4:1 F#4:1 E4:4',
      l: 'God rest ye mer- ry, gen- tle- men, let noth- ing you dis- may, for Je- sus Christ our Sa- vi- our was born up- on this day, to save us all from Sa- tan\'s power when we were gone a- stray. O ti- dings of com- fort and joy, _ com- fort _ and joy, O ti- dings of com- _ fort and joy! _ _' },
    { g: 'carol', n: 'Away in a Manger', by: 'James R. Murray, 1887 (words: anonymous, 1884)', bpm: 90,
      s: 'D5:1 D5:1.5 C5:.5 B4:1 B4:1 A4:1 G4:1 G4:1 F#4:1 E4:1 D4:2 D4:1 D4:1.5 E4:.5 D4:1 D4:1 A4:1 F#4:1 E4:1 D4:1 G4:1 B4:2 D5:1 D5:1.5 C5:.5 B4:1 B4:1 A4:1 G4:1 G4:1 F#4:1 E4:1 D4:2 D4:1 C5:1.5 B4:.5 A4:1 B4:1 A4:1 G4:1 A4:1 E4:1 F#4:1 G4:3',
      l: 'A- way in a man- ger, no crib for a bed, The lit- tle Lord Je- sus laid down His sweet head. The stars in the sky _ looked down where He lay, The lit- tle Lord Je- sus a- sleep on the hay.' },
    { g: 'carol', n: 'Angels We Have Heard on High', by: 'Traditional French (English: James Chadwick, 1862)', bpm: 100,
      s: 'B4:1 B4:1 B4:1 D5:1 D5:1.5 C5:.5 B4:2 B4:1 A4:1 B4:1 D5:1 B4:1.5 A4:.5 G4:2 B4:1 B4:1 B4:1 D5:1 D5:1.5 C5:.5 B4:2 B4:1 A4:1 B4:1 D5:1 B4:1.5 A4:.5 G4:2 D5:2 E5:.5 D5:.5 C5:.5 B4:.5 C5:2 D5:.5 C5:.5 B4:.5 A4:.5 B4:2 C5:.5 B4:.5 A4:.5 G4:.5 A4:1.5 D4:.5 D4:2 G4:1 A4:1 B4:1 C5:1 B4:2 A4:2 D5:2 E5:.5 D5:.5 C5:.5 B4:.5 C5:2 D5:.5 C5:.5 B4:.5 A4:.5 B4:2 C5:.5 B4:.5 A4:.5 G4:.5 A4:1.5 D4:.5 D4:2 G4:1 A4:1 B4:1 C5:1 B4:2 A4:2 G4:4',
      l: 'An- gels we have heard on high, Sweet- ly sing- ing o\'er the plains, And the moun- tains in re- ply, Ech- o- ing their joy- ous strains. Glo- _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ ri- a in ex- cel- sis De- o! Glo- _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ ri- a in ex- cel- sis De- _ o!' },
    { g: 'carol', n: 'Jolly Old Saint Nicholas', by: 'Traditional American (words after Emily Huntington Miller, 1865)', bpm: 110,
      s: 'D5:.5 D5:.5 D5:.5 D5:.5 C5:.5 C5:.5 C5:1 Bb4:.5 Bb4:.5 Bb4:.5 Bb4:.5 D5:2 G4:.5 G4:.5 G4:.5 G4:.5 F4:.5 F4:.5 Bb4:1 A4:.5 Bb4:.5 C5:.5 D5:.25 D5:.25 C5:2 D5:.5 D5:.5 D5:.5 D5:.5 C5:.5 C5:.5 C5:1 Bb4:.5 Bb4:.5 Bb4:.5 Bb4:.5 D5:2 G4:.5 G4:.5 G4:.5 G4:.5 F4:.5 F4:.5 Bb4:1 C5:.5 Bb4:.5 C5:.5 D5:.5 Bb4:2',
      l: 'Jol- ly old Saint Nich- o- las, lean your ear this way! Don\'t you tell a sin- gle soul what I\'m go- ing to say. Christ- mas Eve is com- ing soon; Now, you dear old man, Whis- per what you\'ll bring to me; Tell me if you can.' },
    { g: 'carol', n: 'Patapan', by: 'Bernard de La Monnoye, 1720, traditional Burgundian tune (English words: Oxford Book of Carols, 1928)', bpm: 120,
      s: 'A4:1 A4:1 E5:1 E5:1 D5:1 E5:1 C5:1 B4:.5 C5:.5 D5:1 B4:1 E5:2 C5:2 B4:2 B4:1 C5:1 B4:1 G#4:1 A4:1 B4:1 C5:2 A4:.5 B4:.5 C5:.5 D5:.5 E5:2 D5:.5 E5:.5 D5:.5 C5:.5 B4:2 B4:1 C5:1 B4:1 G#4:1 A4:1 B4:1 C5:2 D5:1 C5:.5 D5:.5 E5:2 D5:.5 C5:.5 B4:.5 C5:.5 A4:2',
      l: 'Wil- lie, take your lit- tle drum, With your whis- tle, Rob- in, come! When we hear the fife and drum, Tu- re- lu- re- lu, pat- a- pat- a- pan, When we hear the fife and drum, Christ- mas should be frol- _ ic- _ some.' },
    { g: 'carol', n: 'Ding Dong Merrily on High', by: '16th-century French dance tune (words: George Ratcliffe Woodward, 1924)', bpm: 100,
      s: 'G4:1 G4:1 A4:.5 G4:.5 F#4:.5 E4:.5 D4:3 D4:1 E4:1 G4:1 G4:1 F#4:1 G4:2 G4:2 G4:1 G4:1 A4:.5 G4:.5 F#4:.5 E4:.5 D4:3 D4:1 E4:1 G4:1 G4:1 F#4:1 G4:2 G4:2 D5:1.5 C5:.5 B4:.5 C5:.5 D5:.5 B4:.5 C5:1.5 B4:.5 A4:.5 B4:.5 C5:.5 A4:.5 B4:1.5 A4:.5 G4:.5 A4:.5 B4:.5 G4:.5 A4:1.5 G4:.5 F#4:.5 G4:.5 A4:.5 F#4:.5 G4:1.5 F#4:.5 E4:.5 F#4:.5 G4:.5 E4:.5 F#4:1.5 E4:.5 D4:1 D4:1 E4:1 G4:1 G4:1 F#4:1 G4:2 G4:2',
      l: 'Ding dong mer- ri- ly on high, In heav\'n the bells are ring- ing: Ding dong ver- i- ly the sky Is riv\'n with an- gel sing- ing. Glo- _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ ri- a, Ho- san- na in ex- cel- sis!' },
    { g: 'carol', n: 'I Saw Three Ships', by: 'Traditional English', bpm: 120,
      s: 'D4:.5 G4:1 G4:.5 A4:1 B4:.5 D5:1 B4:.5 A4:1 C5:.5 B4:1 G4:.5 G4:1 B4:.5 A4:1 F#4:.5 D4:1 D4:.5 G4:1 G4:.5 A4:1 B4:.5 D5:1 B4:.5 A4:1 C5:.5 B4:1 G4:.5 G4:.5 A4:.5 B4:.5 A4:1.5 G4:1',
      l: 'I saw three ships come sail- ing in, On Christ- mas Day, on Christ- mas Day; I saw three ships come sail- ing in, On Christ- mas Day in the morn- ing.' },
    { g: 'carol', n: 'O Little Town of Bethlehem', by: 'Lewis Redner, 1868 (words: Phillips Brooks, 1868)', bpm: 90,
      s: 'A4:1 A4:1 A4:1 G#4:1 A4:1 C5:1 Bb4:1 D4:1 G4:1 F4:1 E4:.5 F4:.5 G4:1 C4:1 A4:3 A4:1 A4:1 A4:1 D5:1 C5:1 C5:1 Bb4:1 D4:1 G4:1 F4:1 E4:.5 F4:.5 A4:1 G4:1 F4:3 A4:1 A4:1 A4:1 G4:1 F4:1 E4:2 E4:1 E4:1 D4:1 E4:1 F4:1 G4:1 A4:3 A4:1 A4:1 A4:1 G#4:1 A4:1 C5:1 Bb4:1 D4:1 D5:1 C5:1 F4:1 A4:1.5 G4:.5 F4:3',
      l: 'O lit- tle town of Beth- le- hem, How still we _ see thee lie! A- bove thy deep and dream- less sleep The si- lent _ stars go by. Yet in thy dark streets shin- eth The ev- er- last- ing light; The hopes and fears of all the years Are met in thee to- night.' },
    { g: 'carol', n: 'Go Tell It on the Mountain', by: 'African-American spiritual, printed 1909 (verse: John W. Work Jr., 1872-1925)', bpm: 100,
      s: 'A4:2 A4:.75 G4:.25 F4:.75 D4:.25 C4:2 F4:2 G4:.5 G4:1 G4:.5 F4:1 G4:1 A4:.75 G4:.25 A4:.75 G4:.25 F4:2 A4:2 A4:.75 G4:.25 F4:.75 D4:.25 C4:2 F4:1 F4:1 A4:1 A4:1 G4:.75 F4:.25 G4:1 F4:3 F4:1 A4:1 C5:1 C5:1 D5:1 C5:1 A4:2 F4:1 G4:1 G4:1 F4:1 G4:1 A4:3 F4:1 A4:1 C5:1 C5:1 D5:1 C5:1 A4:2 F4:1 G4:1 G4:1 F4:1 D4:1 C4:2 Bb4:2 A4:2 A4:.75 G4:.25 F4:.75 D4:.25 C4:2 F4:2 G4:.5 G4:1 G4:.5 F4:1 G4:1 A4:.75 G4:.25 A4:.75 G4:.25 F4:2 A4:2 A4:.75 G4:.25 F4:.75 D4:.25 C4:2 F4:1 F4:1 A4:1 A4:1 G4:.75 F4:.25 G4:1 F4:4',
      l: 'Go, tell it on the moun- tain, O- ver the hills and ev- _ ery- _ where; Go, tell it on the moun- tain That Je- sus Christ _ is born. While shep- herds kept their watch- ing O\'er si- lent flocks by night, Be- hold, through- out the heav- ens There shone a ho- ly light. _ Go, tell it on the moun- tain, O- ver the hills and ev- _ ery- _ where; Go, tell it on the moun- tain That Je- sus Christ _ is born.' },
    { g: 'carol', n: 'What Child Is This', by: 'Traditional English tune "Greensleeves" (words: William Chatterton Dix, 1865)', bpm: 100,
      s: 'E4:.5 G4:1 A4:.5 B4:.75 C5:.25 B4:.5 A4:1 F#4:.5 D4:.75 E4:.25 F#4:.5 G4:1 E4:.5 E4:.75 D#4:.25 E4:.5 F#4:1.5 B3:1 E4:.5 G4:1 A4:.5 B4:.75 C5:.25 B4:.5 A4:1 F#4:.5 D4:.75 E4:.25 F#4:.5 G4:.75 F#4:.25 E4:.5 D#4:.75 C#4:.25 D#4:.5 E4:1.5 E4:1.5 D5:1.5 D5:.75 C#5:.25 B4:.5 A4:1 F#4:.5 D4:.75 E4:.25 F#4:.5 G4:1 E4:.5 E4:.75 D#4:.25 E4:.5 F#4:1 D#4:.5 B3:1.5 D5:1.5 D5:.75 C#5:.25 B4:.5 A4:1 F#4:.5 D4:.75 E4:.25 F#4:.5 G4:.75 F#4:.25 E4:.5 D#4:.75 C#4:.25 D#4:.5 E4:1.5 E4:1',
      l: 'What child is this, _ who, laid to rest, _ On Mar- y\'s lap _ is sleep- ing? Whom an- gels greet _ with an- thems sweet, _ While shep- _ herds watch _ are keep- ing? This, this _ is Christ the King, _ Whom shep- herds guard _ and an- gels sing; Haste, haste _ to bring Him laud, _ The Babe, _ the Son _ of Mar- y.' },
    { g: 'carol', n: 'The Huron Carol (\'Twas in the Moon of Wintertime)', by: 'Traditional French tune "Une jeune pucelle" (English words: J. E. Middleton, 1926)', bpm: 80,
      s: 'D4:.5 G4:.5 A4:.5 Bb4:.5 C5:.5 Bb4:.5 A4:.5 G4:.5 F4:.5 G4:.5 G4:.5 A4:.5 F4:.5 G4:1 R:.5 D4:.5 G4:.5 A4:.5 Bb4:.5 C5:.5 Bb4:.5 A4:.5 G4:.5 F4:.5 G4:.5 Bb4:.5 A4:.5 F4:.5 G4:1 R:.5 G4:.5 D5:.5 D5:.5 A4:.5 Bb4:.5 C5:.75 Bb4:.25 A4:.5 A4:.5 Bb4:.5 A4:.5 G4:.5 G4:.5 A4:.5 G4:.5 G4:.5 F4:.5 D4:.5 G4:.5 G4:1 F4:.5 Eb4:.5 D4:.5 C4:.5 G4:1 F4:.5 D4:.5 G4:.5 G4:.25 A4:.25 Bb4:.5 C5:.5 D5:1 Bb4:.5 A4:.5 G4:1.5',
      l: '\'Twas in the moon of win- ter- time When all the birds had fled, That might- y Git- chi Man- i- tou Sent an- gel choirs in- stead; Be- fore their light the stars grew dim, And won- d\'ring hun- ters heard the hymn: _ Je- sus your King is born, _ Je- sus is born, In ex- cel- sis glo- ri- _ a.' },
    { g: 'classic', n: 'Ode to Joy', by: 'Ludwig van Beethoven, Symphony No. 9, 1824 (words: H. van Dyke, 1907)', bpm: 110,
      s: 'E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 C4:1 C4:1 D4:1 E4:1 E4:1.5 D4:.5 D4:2 E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 C4:1 C4:1 D4:1 E4:1 D4:1.5 C4:.5 C4:2 D4:1 D4:1 E4:1 C4:1 D4:1 E4:.5 F4:.5 E4:1 C4:1 D4:1 E4:.5 F4:.5 E4:1 D4:1 C4:1 D4:1 G3:2 E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 C4:1 C4:1 D4:1 E4:1 D4:1.5 C4:.5 C4:2',
      l: 'Joy- ful, joy- ful, we a- dore Thee, God of glo- ry, Lord of love; Hearts un- fold like flowers be- fore Thee, O- pening to the sun a- bove. Melt the clouds of sin and _ sad- ness; Drive the _ dark of doubt a- way; Giv- er of im- mor- tal glad- ness, Fill us with the light of day!' },
    { g: 'classic', n: 'Twinkle, Twinkle, Little Star', by: 'French tune, used by Mozart in 12 Variations, 1781 (words: Jane Taylor, 1806)', bpm: 100,
      s: 'C4:1 C4:1 G4:1 G4:1 A4:1 A4:1 G4:2 F4:1 F4:1 E4:1 E4:1 D4:1 D4:1 C4:2 G4:1 G4:1 F4:1 F4:1 E4:1 E4:1 D4:2 G4:1 G4:1 F4:1 F4:1 E4:1 E4:1 D4:2 C4:1 C4:1 G4:1 G4:1 A4:1 A4:1 G4:2 F4:1 F4:1 E4:1 E4:1 D4:1 D4:1 C4:2',
      l: 'Twin- kle, twin- kle, lit- tle star, How I won- der what you are! Up a- bove the world so high, Like a dia- mond in the sky. Twin- kle, twin- kle, lit- tle star, How I won- der what you are!' },
    { g: 'classic', n: 'Für Elise (opening)', by: 'Ludwig van Beethoven, 1810', bpm: 70,
      s: 'E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1 R:.5 C4:.5 E4:.5 A4:.5 B4:1 R:.5 E4:.5 G#4:.5 B4:.5 C5:1 R:.5 E4:.5 E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1 R:.5 C4:.5 E4:.5 A4:.5 B4:1 R:.5 E4:.5 C5:.5 B4:.5 A4:2' },
    { g: 'classic', n: 'Eine kleine Nachtmusik (opening)', by: 'Wolfgang Amadeus Mozart, 1787', bpm: 100,
      s: 'G4:1 R:.5 D4:.5 G4:1 R:.5 D4:.5 G4:.5 D4:.5 G4:.5 B4:.5 D5:2 C5:1 R:.5 A4:.5 C5:1 R:.5 A4:.5 C5:.5 A4:.5 F#4:.5 A4:.5 D4:2' },
    { g: 'classic', n: 'Minuet in G', by: 'Christian Petzold, about 1725 (long credited to J. S. Bach)', bpm: 110,
      s: 'D5:1 G4:.5 A4:.5 B4:.5 C5:.5 D5:1 G4:1 G4:1 E5:1 C5:.5 D5:.5 E5:.5 F#5:.5 G5:1 G4:1 G4:1 C5:1 D5:.5 C5:.5 B4:.5 A4:.5 B4:1 C5:.5 B4:.5 A4:.5 G4:.5 F#4:1 G4:.5 A4:.5 B4:.5 G4:.5 A4:3' }
  ];

  const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  // parse(song) -> [{m (midi, singing pitch), b (start beat), d (beats), syl (lyric text or ''), cont (word goes on), hold (slur)}]
  function parse(song) {
    let b = 0; const out = [];
    for (const t of song.s.trim().split(/\s+/)) {
      const r = t.match(/^R:([\d.]+)$/); if (r) { b += parseFloat(r[1]); continue; }
      const m = t.match(/^([A-G])(#|b)?(-?\d):([\d.]+)$/);
      if (!m) throw new Error(song.n + ': bad note ' + t);
      const d = parseFloat(m[4]);
      out.push({ m: 12 * (+m[3] + 1) + PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0), b, d, syl: '', cont: false, hold: false });
      b += d;
    }
    if (song.l) {
      const L = song.l.trim().split(/\s+/);
      L.forEach((w, i) => { const n = out[i]; if (!n) return; if (w === '_') { n.hold = true; return; } n.cont = /-$/.test(w); n.syl = w.replace(/-$/, ''); });
    }
    return out;
  }
  // check() -> list of songs whose lyric count doesn't match their note count
  function check() {
    return SONGS.filter(s => s.l).map(s => ({ n: s.n, notes: parse(s).length, words: s.l.trim().split(/\s+/).length })).filter(x => x.notes !== x.words);
  }
  const API = { SONGS, parse, check };
  if (typeof module !== 'undefined') module.exports = API; else window.SongBook = API;
})();
