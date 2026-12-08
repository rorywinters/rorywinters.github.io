# Script 14 — cut Scratch icons from assets/scratch/shots into assets/scratch (4x Lanczos + sharpen), write icons.json
# Add a row to B (file, shot, box, name, what, where, menu), run it, then run Script 13.
import json, sys
from PIL import Image, ImageFilter, ImageDraw, ImageFont, ImageChops
import os; R=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'assets','scratch')+'/'
S1='shots/editor-code-tab-motion.png'; S2='shots/costumes-tab-paint-editor.png'
B=[ # file, shot, box, name, what, where, menu
('menu-settings',S1,(148,112,268,148),'Settings menu','Language, colour mode and theme','Purple menu bar, left','Settings'),
('menu-file',S1,(296,112,384,148),'File menu','New, Load from your computer, Save to your computer, Save now','Purple menu bar, left','File'),
('menu-edit',S1,(414,112,502,148),'Edit menu','Restore, Turbo Mode','Purple menu bar, left','Edit'),
('share',S1,(768,108,844,150),'Share','Shares the project on the Scratch website','Purple menu bar, right of the project title','Share button'),
('see-project-page',S1,(850,106,1042,152),'See Project Page','Opens the project page (instructions, notes, comments)','Purple menu bar, middle','See Project Page button'),
('tutorials',S1,(1068,112,1172,148),'Tutorials','Opens Scratch’s built-in tutorials','Purple menu bar, middle','Tutorials'),
('debug',S1,(1182,112,1272,148),'Debug','Opens Scratch’s debugging help','Purple menu bar, right of Tutorials','Debug'),
('my-stuff',S1,(1650,110,1692,148),'My Stuff','Lists all your saved projects','Purple menu bar, right, left of your username','Folder button'),
('tab-code',S1,(10,172,118,210),'Code tab','Shows the blocks and the code area','Top left, first tab','Code tab'),
('tab-costumes',S1,(134,174,250,212),'Costumes tab','Opens the paint editor for the sprite’s costumes','Top left, second tab','Costumes tab'),
('tab-sounds',S1,(272,174,372,212),'Sounds tab','Opens the sound editor','Top left, third tab','Sounds tab'),
('green-flag',S1,(1300,170,1345,205),'Green flag','Starts the project (runs every when-green-flag-clicked script)','Above the stage, left','Click the green flag'),
('stop',S1,(1345,170,1385,205),'Stop','Stops every script','Above the stage, right of the green flag','Click the red stop sign'),
('stage-small',S1,(1772,166,1812,208),'Small stage','Makes the stage small so the code area is bigger','Above the stage, top right','Small stage button'),
('stage-normal',S1,(1816,166,1860,208),'Normal stage','Puts the stage back to normal size','Above the stage, top right','Normal stage button'),
('full-screen',S1,(1862,166,1906,208),'Full screen','Shows the stage full screen','Above the stage, far top right','Full screen button'),
('cat-motion',S1,(8,218,80,268),'Motion','Blue blocks that move and turn sprites','Block categories, left column','Click Motion'),
('cat-looks',S1,(8,278,80,326),'Looks','Purple blocks for costumes, size, speech and effects','Block categories, left column','Click Looks'),
('cat-sound',S1,(8,335,80,383),'Sound','Pink blocks that play sounds','Block categories, left column','Click Sound'),
('cat-events',S1,(8,392,80,440),'Events','Yellow hat blocks that start scripts (green flag, key pressed)','Block categories, left column','Click Events'),
('cat-control',S1,(8,450,80,498),'Control','Orange blocks: wait, repeat, forever, if','Block categories, left column','Click Control'),
('cat-sensing',S1,(8,507,80,556),'Sensing','Light blue blocks that check touching, keys and the mouse','Block categories, left column','Click Sensing'),
('cat-operators',S1,(10,565,78,613),'Operators','Green blocks for maths, comparing and random numbers','Block categories, left column','Click Operators'),
('cat-variables',S1,(10,622,78,670),'Variables','Dark orange blocks for variables and lists','Block categories, left column','Click Variables'),
('cat-my-blocks',S1,(10,680,78,728),'My Blocks','Pink blocks you make yourself','Block categories, left column','Click My Blocks'),
('add-extension',S1,(6,906,80,972),'Add Extension','Adds extra block sets (Pen, Music, Video Sensing)','Bottom left corner','Click the button under the categories'),
('zoom-in',S1,(1206,776,1260,828),'Zoom in','Makes the blocks in the code area bigger','Bottom right of the code area','Click the + magnifier'),
('zoom-out',S1,(1206,826,1260,878),'Zoom out','Makes the blocks in the code area smaller','Bottom right of the code area','Click the − magnifier'),
('zoom-reset',S1,(1206,884,1260,938),'Reset zoom','Puts the code area back to normal size','Bottom right of the code area','Click the = button'),
('show-sprite',S1,(1360,745,1403,787),'Show','Makes the sprite visible','Sprite info panel, Show row','Click the eye'),
('hide-sprite',S1,(1403,745,1446,787),'Hide','Hides the sprite','Sprite info panel, Show row','Click the crossed-out eye'),
('sprite-x',S1,(1544,700,1572,725),'x position','Left-right position of the sprite','Sprite info panel, top row','Type in the x box'),
('sprite-y',S1,(1680,698,1700,727),'y position','Up-down position of the sprite','Sprite info panel, top row','Type in the y box'),
('delete-sprite',S1,(1378,803,1414,839),'Delete','Deletes the selected sprite (or costume)','Top right corner of the selected sprite or costume','Click the bin'),
('choose-sprite',S1,(1722,938,1794,1004),'Choose a Sprite','Adds a sprite (pick, paint, surprise or upload)','Sprite pane, bottom right','Hover, then pick'),
('choose-backdrop',S1,(1826,938,1898,1004),'Choose a Backdrop','Adds a backdrop to the stage','Stage pane, bottom right','Hover, then pick'),
('block-move-steps',S1,(90,246,222,296),'move (10) steps','Moves the sprite forward the way it is pointing','Code tab → Motion','Drag it into the code area'),
('block-turn-right',S1,(90,304,258,354),'turn right (15) degrees','Turns the sprite clockwise','Code tab → Motion','Drag it into the code area'),
('block-turn-left',S1,(90,362,258,412),'turn left (15) degrees','Turns the sprite anticlockwise','Code tab → Motion','Drag it into the code area'),
('block-go-to-random',S1,(90,438,288,488),'go to (random position)','Jumps to a random spot, the mouse or another sprite','Code tab → Motion','Drag it into the code area'),
('block-go-to-xy',S1,(90,496,254,546),'go to x: () y: ()','Jumps to an exact x and y','Code tab → Motion','Drag it into the code area'),
('block-glide-random',S1,(90,553,374,603),'glide (1) secs to (random position)','Slides smoothly to a spot','Code tab → Motion','Drag it into the code area'),
('block-glide-xy',S1,(90,611,340,661),'glide (1) secs to x: () y: ()','Slides smoothly to an exact x and y','Code tab → Motion','Drag it into the code area'),
('block-point-in-direction',S1,(90,688,258,738),'point in direction (90)','Turns to face a direction (90 = right)','Code tab → Motion','Drag it into the code area'),
('block-point-towards',S1,(90,745,330,795),'point towards (mouse-pointer)','Turns to face the mouse or another sprite','Code tab → Motion','Drag it into the code area'),
('block-change-x',S1,(90,823,224,873),'change x by (10)','Moves right (or left with a minus number)','Code tab → Motion','Drag it into the code area'),
('block-set-x',S1,(90,880,194,930),'set x to (0)','Puts the sprite at an exact left-right spot','Code tab → Motion','Drag it into the code area'),
('paint-undo',S2,(444,78,484,116),'Undo','Takes back the last change','Costumes tab, beside the costume name','Undo arrow (Shortcut: Ctrl Z)'),
('paint-redo',S2,(484,78,524,116),'Redo','Puts back what Undo took away','Costumes tab, beside Undo','Redo arrow (Shortcut: Ctrl Shift Z)'),
('paint-group',S2,(545,70,595,122),'Group','Joins the selected shapes into one','Costumes tab, top row','Group'),
('paint-ungroup',S2,(600,70,660,122),'Ungroup','Splits a group back into shapes','Costumes tab, top row','Ungroup'),
('paint-forward',S2,(684,70,740,122),'Forward','Moves the shape one layer up','Costumes tab, top row','Forward'),
('paint-backward',S2,(744,70,806,122),'Backward','Moves the shape one layer down','Costumes tab, top row','Backward'),
('paint-front',S2,(838,70,882,122),'Front','Moves the shape to the very top','Costumes tab, top row','Front'),
('paint-back',S2,(896,70,944,122),'Back','Moves the shape to the very bottom','Costumes tab, top row','Back'),
('paint-copy',S2,(545,140,590,192),'Copy','Copies the selected shape','Costumes tab, second row','Copy (Shortcut: Ctrl C)'),
('paint-paste',S2,(605,140,650,192),'Paste','Pastes the copied shape','Costumes tab, second row','Paste (Shortcut: Ctrl V)'),
('paint-delete',S2,(688,140,738,192),'Delete','Deletes the selected shape','Costumes tab, second row','Delete (Shortcut: Delete)'),
('paint-flip-horizontal',S2,(770,140,860,192),'Flip Horizontal','Mirrors the shape left to right','Costumes tab, second row','Flip Horizontal'),
('paint-flip-vertical',S2,(862,140,938,192),'Flip Vertical','Flips the shape upside down','Costumes tab, second row','Flip Vertical'),
('paint-fill-colour',S2,(198,142,295,188),'Fill','Colour inside the shape','Costumes tab, second row, left','Click the Fill swatch'),
('paint-outline-colour',S2,(308,142,428,188),'Outline','Colour and thickness of the shape’s edge','Costumes tab, second row, beside Fill','Click the Outline swatch; type the width'),
('paint-tool-select',S2,(208,235,262,287),'Select tool','Picks, moves and resizes shapes','Costumes tab, tool column, first','Click the arrow'),
('paint-tool-reshape',S2,(298,235,352,287),'Reshape tool','Drags the points of a shape','Costumes tab, tool column, right of Select','Click the pointer with a point'),
('paint-tool-brush',S2,(208,295,262,347),'Brush','Draws freehand lines','Costumes tab, tool column','Click the brush'),
('paint-tool-eraser',S2,(298,295,352,347),'Eraser','Rubs out parts of shapes','Costumes tab, tool column','Click the eraser'),
('paint-tool-fill',S2,(208,355,262,407),'Fill tool','Fills a shape with the Fill colour','Costumes tab, tool column','Click the paint bucket'),
('paint-tool-text',S2,(298,355,352,407),'Text','Types words onto the costume','Costumes tab, tool column','Click the T'),
('paint-tool-line',S2,(208,415,262,467),'Line','Draws straight lines','Costumes tab, tool column','Click the line'),
('paint-tool-circle',S2,(298,415,352,467),'Circle','Draws circles and ovals (hold Shift for a perfect circle)','Costumes tab, tool column','Click the circle'),
('paint-tool-rectangle',S2,(208,475,262,527),'Rectangle','Draws rectangles (hold Shift for a square)','Costumes tab, tool column','Click the square'),
('paint-convert-to-bitmap',S2,(362,746,552,796),'Convert to Bitmap','Turns the costume into pixels (Bitmap mode)','Costumes tab, under the drawing area, left','Convert to Bitmap'),
('paint-zoom-out',S2,(1140,758,1174,788),'Zoom out','Makes the costume smaller on screen','Costumes tab, under the drawing area, right','Click the − magnifier'),
('paint-zoom-reset',S2,(1181,758,1211,788),'Reset zoom','Back to normal size','Costumes tab, under the drawing area, right','Click the = button'),
('paint-zoom-in',S2,(1221,758,1254,788),'Zoom in','Makes the costume bigger on screen','Costumes tab, under the drawing area, right','Click the + magnifier'),
('choose-costume',S2,(60,732,130,802),'Choose a Costume','Adds a costume (pick, paint, surprise or upload)','Costumes tab, bottom left','Hover, then pick'),
]
S3='shots/sounds-tab-sound-editor.png'
B+=[
('sound-copy',S3,(612,136,664,190),'Copy','Copies the selected part of the sound','Sounds tab, top row','Copy (Shortcut: Ctrl C)'),
('sound-paste',S3,(694,136,744,190),'Paste','Pastes the copied part into the sound','Sounds tab, top row','Paste (Shortcut: Ctrl V)'),
('sound-copy-to-new',S3,(756,136,842,190),'Copy to New','Makes a new sound from the selected part','Sounds tab, top row','Copy to New'),
('sound-delete',S3,(872,136,926,190),'Delete','Cuts out the selected part of the sound','Sounds tab, top row, right','Delete (Shortcut: Delete)'),
('sound-undo',S3,(481,146,512,176),'Undo','Takes back the last change','Sounds tab, beside the sound name','Undo arrow (Shortcut: Ctrl Z)'),
('sound-redo',S3,(521,146,552,176),'Redo','Puts back what Undo took away','Sounds tab, beside Undo','Redo arrow (Shortcut: Ctrl Shift Z)'),
('sound-play',S3,(206,560,274,626),'Play','Plays the sound','Sounds tab, under the sound wave, left','Click the round play button'),
('sound-faster',S3,(302,568,356,620),'Faster','Speeds the sound up (higher pitch)','Sounds tab, effects row','Faster'),
('sound-slower',S3,(378,568,430,620),'Slower','Slows the sound down (lower pitch)','Sounds tab, effects row','Slower'),
('sound-louder',S3,(452,568,504,620),'Louder','Turns the sound up','Sounds tab, effects row','Louder'),
('sound-softer',S3,(528,568,580,620),'Softer','Turns the sound down','Sounds tab, effects row','Softer'),
('sound-mute',S3,(604,568,654,620),'Mute','Makes the selected part silent','Sounds tab, effects row','Mute'),
('sound-fade-in',S3,(676,568,730,620),'Fade in','Starts quiet and gets louder','Sounds tab, effects row','Fade in'),
('sound-fade-out',S3,(750,568,808,620),'Fade out','Gets quieter to silence','Sounds tab, effects row','Fade out'),
('sound-reverse',S3,(826,568,882,620),'Reverse','Plays the sound backwards','Sounds tab, effects row','Reverse'),
('sound-robot',S3,(904,568,954,620),'Robot','Gives the sound a robot voice','Sounds tab, effects row','Robot'),
('choose-sound',S3,(60,792,130,862),'Choose a Sound','Adds a sound (pick, record, surprise or upload)','Sounds tab, bottom left','Hover, then pick'),
]
S4='shots/choose-sprite-menu.png'
B+=[
('sprite-menu-upload',S4,(14,16,52,42),'Upload Sprite','Adds a sprite from a picture file on your computer','Choose a Sprite pop-up (hover the cat button), top','Hover Choose a Sprite → Upload Sprite'),
('sprite-menu-surprise',S4,(14,58,52,84),'Surprise','Adds a random sprite from the library','Choose a Sprite pop-up, second','Hover Choose a Sprite → Surprise'),
('sprite-menu-paint',S4,(14,102,52,130),'Paint','Adds a blank sprite and opens the Costumes tab to draw it','Choose a Sprite pop-up, third','Hover Choose a Sprite → Paint'),
('sprite-menu-choose',S4,(14,146,52,174),'Choose a Sprite (library)','Opens the sprite library to pick one','Choose a Sprite pop-up, fourth','Hover Choose a Sprite → Choose a Sprite'),
('choose-sprite-hover',S4,(0,183,65,247),'Choose a Sprite (mouse over it)','The button turns green when the mouse is on it and the pop-up opens','Sprite pane, bottom right','Hover the cat button'),
]
S5='shots/blocks-motion-end-looks-start.png'
B+=[
('block-change-y',S5,(4,64,142,114),'change y by (10)','Moves up (or down with a minus number)','Code tab \u2192 Motion','Drag it into the code area'),
('block-set-y',S5,(4,122,112,172),'set y to (0)','Puts the sprite at an exact up-down spot','Code tab \u2192 Motion','Drag it into the code area'),
('block-if-on-edge-bounce',S5,(4,200,142,252),'if on edge, bounce','Turns the sprite around when it touches the edge of the stage','Code tab \u2192 Motion','Drag it into the code area'),
('block-set-rotation-style',S5,(4,278,228,330),'set rotation style (left-right)','Stops the sprite flipping upside down when it turns','Code tab \u2192 Motion','Drag it into the code area'),
('block-x-position',S5,(38,360,130,400),'x position','Reports the sprite\u2019s left-right position (tick the box to show it on the stage)','Code tab \u2192 Motion, near the bottom','Drop it into a block that has a round hole'),
('block-y-position',S5,(38,403,130,443),'y position','Reports the sprite\u2019s up-down position','Code tab \u2192 Motion, near the bottom','Drop it into a block that has a round hole'),
('block-direction',S5,(38,448,122,488),'direction','Reports which way the sprite is pointing','Code tab \u2192 Motion, bottom','Drop it into a block that has a round hole'),
('block-say-for-secs',S5,(4,538,238,592),'say (Hello!) for (2) seconds','Shows a speech bubble, then hides it','Code tab \u2192 Looks, first','Drag it into the code area'),
('block-say',S5,(4,595,115,647),'say (Hello!)','Shows a speech bubble that stays','Code tab \u2192 Looks','Drag it into the code area'),
('block-think-for-secs',S5,(4,652,249,707),'think (Hmm...) for (2) seconds','Shows a thought bubble, then hides it','Code tab \u2192 Looks','Drag it into the code area'),
('block-think',S5,(4,710,127,753),'think (Hmm...)','Shows a thought bubble that stays','Code tab \u2192 Looks','Drag it into the code area'),
]
S6='shots/blocks-looks-costumes-effects.png'
B+=[
('block-switch-costume',S6,(4, 8, 240, 60),'switch costume to (costume2)','Changes to a chosen costume','Code tab \u2192 Looks','Drag it into the code area'),
('block-next-costume',S6,(4, 66, 110, 116),'next costume','Changes to the next costume (makes walking animations)','Code tab \u2192 Looks','Drag it into the code area'),
('block-switch-backdrop',S6,(4, 123, 250, 174),'switch backdrop to (backdrop1)','Changes the stage to a chosen backdrop','Code tab \u2192 Looks','Drag it into the code area'),
('block-next-backdrop',S6,(4, 180, 116, 230),'next backdrop','Changes the stage to the next backdrop','Code tab \u2192 Looks','Drag it into the code area'),
('block-change-size',S6,(4, 260, 156, 312),'change size by (10)','Makes the sprite bigger (or smaller with a minus number)','Code tab \u2192 Looks','Drag it into the code area'),
('block-set-size',S6,(4, 316, 153, 368),'set size to (100) %','Sets an exact size (100 = normal)','Code tab \u2192 Looks','Drag it into the code area'),
('block-change-effect',S6,(4, 393, 243, 444),'change (color) effect by (25)','Changes a graphic effect a little (colour, ghost, brightness...)','Code tab \u2192 Looks','Drag it into the code area'),
('block-set-effect',S6,(4, 453, 220, 504),'set (color) effect to (0)','Sets a graphic effect to an exact amount','Code tab \u2192 Looks','Drag it into the code area'),
('block-clear-graphic-effects',S6,(4, 513, 151, 564),'clear graphic effects','Takes off every graphic effect','Code tab \u2192 Looks','Drag it into the code area'),
('block-show',S6,(4, 590, 65, 640),'show','Makes the sprite visible','Code tab \u2192 Looks','Drag it into the code area'),
('block-hide',S6,(4, 648, 65, 698),'hide','Hides the sprite','Code tab \u2192 Looks','Drag it into the code area'),
]
S7='shots/blocks-looks-layers-sound.png'
S8='shots/blocks-sound-volume-events.png'
B+=[
('block-go-to-layer',S7,(4, 8, 166, 62),'go to (front) layer','Puts the sprite in front of (or behind) all the others','Code tab \u2192 Looks','Drag it into the code area'),
('block-go-layers',S7,(4, 68, 230, 122),'go (forward) (1) layers','Moves the sprite forward or back by some layers','Code tab \u2192 Looks','Drag it into the code area'),
('block-costume-number',S7,(41, 130, 210, 170),'costume (number)','Reports the costume number or name','Code tab \u2192 Looks','Drop it into a block that has a round hole'),
('block-backdrop-number',S7,(41, 175, 215, 215),'backdrop (number)','Reports the backdrop number or name','Code tab \u2192 Looks','Drop it into a block that has a round hole'),
('block-size',S7,(41, 220, 95, 260),'size','Reports the sprite\\u2019s size','Code tab \u2192 Looks','Drop it into a block that has a round hole'),
('block-play-sound-until-done',S7,(4, 313, 246, 362),'play sound (Meow) until done','Plays a sound and waits until it ends','Code tab \u2192 Sound','Drag it into the code area'),
('block-start-sound',S7,(4, 371, 183, 420),'start sound (Meow)','Starts a sound and carries straight on','Code tab \u2192 Sound','Drag it into the code area'),
('block-stop-all-sounds',S7,(4, 428, 121, 480),'stop all sounds','Stops every sound playing','Code tab \u2192 Sound','Drag it into the code area'),
('block-change-sound-effect',S7,(4, 505, 243, 557),'change (pitch) effect by (10)','Raises the pitch (or pans left/right) a little','Code tab \u2192 Sound','Drag it into the code area'),
('block-set-sound-effect',S7,(4, 565, 222, 617),'set (pitch) effect to (100)','Sets the pitch or pan to an exact amount','Code tab \u2192 Sound','Drag it into the code area'),
('block-clear-sound-effects',S7,(4, 625, 145, 677),'clear sound effects','Puts pitch and pan back to normal','Code tab \u2192 Sound','Drag it into the code area'),
('block-change-volume',S8,(4, 8, 181, 60),'change volume by (-10)','Turns this sprite\\u2019s sounds up or down','Code tab \u2192 Sound','Drag it into the code area'),
('block-set-volume',S8,(4, 64, 173, 116),'set volume to (100) %','Sets an exact volume (100 = normal)','Code tab \u2192 Sound','Drag it into the code area'),
('block-volume',S8,(35, 121, 113, 160),'volume','Reports the sprite\\u2019s volume','Code tab \u2192 Sound','Drop it into a block that has a round hole'),
('block-when-flag-clicked',S8,(4, 203, 136, 270),'when green flag clicked','Starts the script when the green flag is clicked','Code tab \u2192 Events','Drag it to the top of a script'),
('block-when-key-pressed',S8,(4, 288, 208, 354),'when (space) key pressed','Starts the script when a key is pressed','Code tab \u2192 Events','Drag it to the top of a script'),
('block-when-sprite-clicked',S8,(4, 358, 168, 420),'when this sprite clicked','Starts the script when the sprite is clicked','Code tab \u2192 Events','Drag it to the top of a script'),
('block-when-backdrop-switches',S8,(4, 423, 293, 494),'when backdrop switches to (backdrop1)','Starts the script when the stage changes to that backdrop','Code tab \u2192 Events','Drag it to the top of a script'),
('block-when-loudness',S8,(4, 523, 208, 592),'when (loudness) > (10)','Starts the script when the sound or timer goes over a number','Code tab \u2192 Events','Drag it to the top of a script'),
('block-when-i-receive',S8,(4, 618, 208, 685),'when I receive (message1)','Starts the script when a broadcast message arrives','Code tab \u2192 Events','Drag it to the top of a script'),
('block-broadcast',S8,(4, 688, 190, 742),'broadcast (message1)','Sends a message to every sprite and the stage','Code tab \u2192 Events','Drag it into the code area'),
]
S9='shots/blocks-broadcast-control.png'
B+=[
('block-broadcast-and-wait',S9,(4, 6, 249, 54),'broadcast (message1) and wait','Sends a message and waits until every script it starts has finished','Code tab \u2192 Events','Drag it into the code area'),
('block-wait',S9,(4, 110, 151, 160),'wait (1) seconds','Pauses the script','Code tab \u2192 Control','Drag it into the code area'),
('block-repeat',S9,(4, 186, 151, 284),'repeat (10)','Runs the blocks inside a set number of times','Code tab \u2192 Control','Drag it into the code area'),
('block-forever',S9,(4, 290, 151, 387),'forever','Runs the blocks inside over and over until Stop','Code tab \u2192 Control','Drag it into the code area'),
('block-if-then',S9,(4, 408, 151, 504),'if < > then','Runs the blocks inside only when the condition is true','Code tab \u2192 Control','Drag it into the code area'),
('block-if-then-else',S9,(4, 513, 151, 657),'if < > then / else','Runs the top blocks when true, the bottom blocks when false','Code tab \u2192 Control','Drag it into the code area'),
('block-wait-until',S9,(4, 664, 133, 718),'wait until < >','Pauses until the condition is true','Code tab \u2192 Control','Drag it into the code area'),
]
S10='shots/blocks-control-end-sensing.png'
S11='shots/blocks-sensing-rest.png'
B+=[
('block-repeat-until',S10,(4, 2, 145, 100),'repeat until < >','Runs the blocks inside until the condition is true','Code tab \u2192 Control','Drag it into the code area'),
('block-stop',S10,(4, 126, 101, 177),'stop (all)','Stops all scripts, this script, or the sprite’s other scripts','Code tab \u2192 Control','Drag it into the code area'),
('block-when-start-as-clone',S10,(4, 196, 161, 264),'when I start as a clone','Starts the script in each new clone','Code tab \u2192 Control','Drag it to the top of a script'),
('block-create-clone',S10,(4, 270, 198, 322),'create clone of (myself)','Makes a copy of the sprite','Code tab \u2192 Control','Drag it into the code area'),
('block-delete-this-clone',S10,(4, 328, 123, 377),'delete this clone','Removes the clone running the script','Code tab \u2192 Control','Drag it into the code area'),
('block-touching',S10,(2, 426, 246, 472),'touching (mouse-pointer)?','True when the sprite touches the mouse, the edge or another sprite','Code tab \u2192 Sensing','Drop it into a block that has a pointed hole'),
('block-touching-color',S10,(2, 471, 198, 514),'touching color ( )?','True when the sprite touches a colour','Code tab \u2192 Sensing','Drop it into a block that has a pointed hole'),
('block-color-touching-color',S10,(2, 513, 243, 560),'color ( ) is touching ( )?','True when one colour on the sprite touches another','Code tab \u2192 Sensing','Drop it into a block that has a pointed hole'),
('block-distance-to',S10,(2, 561, 225, 602),'distance to (mouse-pointer)','Reports how far away the mouse or a sprite is','Code tab \u2192 Sensing','Drop it into a block that has a round hole'),
('block-ask-and-wait',S10,(2, 623, 253, 672),'ask (What’s your name?) and wait','Asks a question and waits for typing','Code tab \u2192 Sensing','Drag it into the code area'),
('block-answer',S10,(31, 683, 108, 722),'answer','Reports what was typed for the last ask','Code tab \u2192 Sensing','Drop it into a block that has a round hole'),
('block-key-pressed',S11,(2, 2, 216, 40),'key (space) pressed?','True while that key is held down','Code tab \u2192 Sensing','Drop it into a block that has a pointed hole'),
('block-mouse-down',S11,(2, 43, 130, 82),'mouse down?','True while the mouse button is held down','Code tab \u2192 Sensing','Drop it into a block that has a pointed hole'),
('block-mouse-x',S11,(2, 86, 83, 122),'mouse x','Reports the mouse’s left-right position','Code tab \u2192 Sensing','Drop it into a block that has a round hole'),
('block-mouse-y',S11,(2, 133, 83, 172),'mouse y','Reports the mouse’s up-down position','Code tab \u2192 Sensing','Drop it into a block that has a round hole'),
('block-set-drag-mode',S11,(2, 195, 210, 247),'set drag mode (draggable)','Lets players drag the sprite in full screen','Code tab \u2192 Sensing','Drag it into the code area'),
('block-loudness',S11,(35, 276, 123, 317),'loudness','Reports how loud the microphone hears','Code tab \u2192 Sensing','Drop it into a block that has a round hole'),
('block-timer',S11,(35, 338, 101, 380),'timer','Reports seconds since the timer was reset','Code tab \u2192 Sensing','Drop it into a block that has a round hole'),
('block-reset-timer',S11,(2, 383, 93, 432),'reset timer','Sets the timer back to 0','Code tab \u2192 Sensing','Drag it into the code area'),
('block-of-stage',S11,(2, 460, 235, 504),'(backdrop #) of (Stage)','Reports a value from the stage or another sprite','Code tab \u2192 Sensing','Drop it into a block that has a round hole'),
('block-current',S11,(35, 526, 175, 569),'current (year)','Reports the year, month, day, hour, minute or second','Code tab \u2192 Sensing','Drop it into a block that has a round hole'),
('block-days-since-2000',S11,(2, 576, 128, 614),'days since 2000','Reports the days since the year 2000','Code tab \u2192 Sensing','Drop it into a block that has a round hole'),
('block-online',S11,(35, 641, 118, 679),'online?','True when the computer is online','Code tab \u2192 Sensing','Drop it into a block that has a pointed hole'),
('block-username',S11,(35, 683, 128, 722),'username','Reports the Scratch username of the player','Code tab \u2192 Sensing','Drop it into a block that has a round hole'),
]
S12='shots/blocks-operators.png'
S13='shots/blocks-operators-end-variables.png'
B+=[
('block-add',S12,(3, 30, 110, 67),'( ) + ( )','Adds two numbers','Code tab \u2192 Operators','Drop it into a block that has a round hole'),
('block-subtract',S12,(3, 76, 110, 114),'( ) - ( )','Takes one number from another','Code tab \u2192 Operators','Drop it into a block that has a round hole'),
('block-multiply',S12,(3, 118, 110, 157),'( ) * ( )','Multiplies two numbers','Code tab \u2192 Operators','Drop it into a block that has a round hole'),
('block-divide',S12,(3, 161, 110, 200),'( ) / ( )','Divides one number by another','Code tab \u2192 Operators','Drop it into a block that has a round hole'),
('block-pick-random',S12,(3, 226, 203, 265),'pick random (1) to (10)','Reports a random number between the two','Code tab \u2192 Operators','Drop it into a block that has a round hole'),
('block-greater-than',S12,(3, 288, 136, 329),'( ) > (50)','True when the first is bigger','Code tab \u2192 Operators','Drop it into a block that has a pointed hole'),
('block-less-than',S12,(3, 333, 136, 374),'( ) < (50)','True when the first is smaller','Code tab \u2192 Operators','Drop it into a block that has a pointed hole'),
('block-equals',S12,(3, 376, 136, 419),'( ) = (50)','True when both are the same','Code tab \u2192 Operators','Drop it into a block that has a pointed hole'),
('block-and',S12,(3, 440, 143, 484),'< > and < >','True when both are true','Code tab \u2192 Operators','Drop it into a block that has a pointed hole'),
('block-or',S12,(3, 485, 136, 529),'< > or < >','True when either one is true','Code tab \u2192 Operators','Drop it into a block that has a pointed hole'),
('block-not',S12,(3, 528, 105, 572),'not < >','Flips true and false','Code tab \u2192 Operators','Drop it into a block that has a pointed hole'),
('block-join',S12,(3, 594, 183, 634),'join (apple) (banana)','Joins two pieces of text','Code tab \u2192 Operators','Drop it into a block that has a round hole'),
('block-letter-of',S12,(3, 638, 178, 678),'letter (1) of (apple)','Reports one letter of some text','Code tab \u2192 Operators','Drop it into a block that has a round hole'),
('block-length-of',S12,(3, 680, 141, 720),'length of (apple)','Reports how many letters the text has','Code tab \u2192 Operators','Drop it into a block that has a round hole'),
('block-contains',S13,(2, 3, 200, 42),'(apple) contains (a)?','True when the text has those letters in it','Code tab \u2192 Operators','Drop it into a block that has a pointed hole'),
('block-mod',S13,(2, 66, 126, 104),'( ) mod ( )','Reports the remainder after dividing','Code tab \u2192 Operators','Drop it into a block that has a round hole'),
('block-round',S13,(2, 110, 101, 149),'round ( )','Rounds to the nearest whole number','Code tab \u2192 Operators','Drop it into a block that has a round hole'),
('block-math-of',S13,(2, 171, 136, 212),'(abs) of ( )','Maths functions: abs, floor, sqrt, sin and more','Code tab \u2192 Operators','Drop it into a block that has a round hole'),
('block-make-a-variable',S13,(3, 268, 175, 309),'Make a Variable','Makes a new variable (a named box that holds a value)','Code tab \u2192 Variables','Click the button, type a name, OK'),
('block-my-variable',S13,(33, 316, 136, 354),'(my variable)','Reports the variable’s value (tick the box to show it on the stage)','Code tab \u2192 Variables','Drop it into a block that has a round hole'),
('block-set-variable',S13,(3, 368, 220, 417),'set (my variable) to (0)','Puts a value in the variable','Code tab \u2192 Variables','Drag it into the code area'),
('block-change-variable',S13,(3, 425, 238, 472),'change (my variable) by (1)','Adds to the variable (or takes away with a minus number)','Code tab \u2192 Variables','Drag it into the code area'),
('block-show-variable',S13,(3, 481, 210, 527),'show variable (my variable)','Shows the variable’s box on the stage','Code tab \u2192 Variables','Drag it into the code area'),
('block-hide-variable',S13,(3, 538, 210, 584),'hide variable (my variable)','Hides the variable’s box','Code tab \u2192 Variables','Drag it into the code area'),
('block-make-a-list',S13,(3, 595, 146, 635),'Make a List','Makes a new list','Code tab \u2192 Variables','Click the button, type a name, OK'),
('block-make-a-block',S13,(3, 668, 160, 709),'Make a Block','Makes your own block','Code tab \u2192 My Blocks','Click the button, name it, OK'),
]
S14='shots/sprite-info-name-x-y.png'
B+=[
('sprite-name',S14,(2,4,212,46),'Sprite name box','The selected sprite\u2019s name; click and type to rename it','Sprite pane, top left','Click the box, type, press Enter'),
('sprite-x-box',S14,(226,4,346,46),'x box','Left-right position of the sprite (0 is the middle; right is +)','Sprite pane, top row','Click the box, type a number, press Enter'),
('sprite-y-box',S14,(352,4,476,46),'y box','Up-down position of the sprite (0 is the middle; up is +)','Sprite pane, top row','Click the box, type a number, press Enter'),
]
S15='shots/dropdown-space-key.png'
B+=[
('dropdown-key',S15,(0,0,72,36),'Key dropdown (space)','Picks which key the block listens for (space, arrows, letters, any)','Inside when key pressed and key pressed? blocks','Click the white triangle, pick a key'),
]
S16='shots/key-dropdown-open.png'
B+=[
('key-choice-right-arrow',S16,(0,154,266,206),'Key list: right arrow (ticked)','The open key list; the tick shows the key now picked','Opens under the key dropdown in when key pressed and key pressed? blocks','Click the white triangle, then click a key in the list'),
]
ims={}
def tight(im,box):
    c=im.crop(box); w,h=c.size
    px=c.load(); bg=max(((px[x,0]) for x in range(w)), key=lambda p: sum(1 for x in range(w) if px[x,0]==p))
    diff=ImageChops.difference(c,Image.new('RGB',c.size,bg)).convert('L').point(lambda v:255 if v>24 else 0)
    bb=diff.getbbox() or (0,0,w,h)
    x0=max(0,bb[0]-3);y0=max(0,bb[1]-3);x1=min(w,bb[2]+3);y1=min(h,bb[3]+3)
    return (box[0]+x0,box[1]+y0,box[0]+x1,box[1]+y1)
rows=[]
for f,shot,box,name,what,where,menu in B:
    im=ims.setdefault(shot,Image.open(R+shot).convert('RGB'))
    t=tight(im,box); c=im.crop(t)
    c.save(R+'icons-original/icon-'+f+'.png')
    big=c.resize((c.width*4,c.height*4),Image.LANCZOS).filter(ImageFilter.UnsharpMask(3,90,2))
    big.save(R+'icon-'+f+'.png')
    rows.append(dict(file='icon-'+f+'.png',name=name,what=what,where=where,menu=menu,version='Scratch 3 (scratch.mit.edu, Dec 2026)',shot=shot,box=[t[0],t[1],t[2]-t[0],t[3]-t[1]]))
json.dump(rows,open(R+'icons.json','w'),indent=1,ensure_ascii=False)
# contact sheet
cw,ch=260,130; cols=6; n=len(rows); sheet=Image.new('RGB',(cw*cols,ch*((n+cols-1)//cols)),'white'); d=ImageDraw.Draw(sheet)
for i,r in enumerate(rows):
    o=Image.open(R+'icons-original/'+r['file']); s=min(3,(cw-20)/o.width,(ch-30)/o.height); o=o.resize((int(o.width*s),int(o.height*s)))
    x=(i%cols)*cw;y=(i//cols)*ch; sheet.paste(o,(x+10,y+5)); d.rectangle((x,y,x+cw-1,y+ch-1),outline='#ccc'); d.text((x+5,y+ch-18),r['file'][5:-4],fill='black')
sheet.save('/tmp/scratch-contact.png'); print(n)

# ---- Sharp versions (Rory, Dec 8, 2026: "improve the resolution of the icons") ----
# Where Scratch's own icon exists as an SVG (scratch-gui v4.1.7 and scratch-paint v2.2.518,
# both BSD 3-clause, licences in assets/scratch/svg/), the lesson PNG is drawn from that SVG
# instead of the enlarged crop. White icons get the background colour they sit on in Scratch.
import re, subprocess, glob
SRC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'scratch-svg-src')+'/'
PURPLE='#855CD6'; GREEN='#0FBD8C'
BG={'menu-settings':('rect',PURPLE),'menu-file':('rect',PURPLE),'menu-edit':('rect',PURPLE),'see-project-page':('rect',PURPLE),
 'tutorials':('rect',PURPLE),'add-extension':('rect',PURPLE),'paint-convert-to-bitmap':('rect',PURPLE),
 'sprite-menu-upload':('rect',PURPLE),'sprite-menu-surprise':('rect',PURPLE),'sprite-menu-paint':('rect',PURPLE),'sprite-menu-choose':('rect',PURPLE),
 'choose-sprite':('circle',PURPLE),'choose-backdrop':('circle',PURPLE),'choose-costume':('circle',PURPLE),'choose-sound':('circle',PURPLE),
 'delete-sprite':('circle',PURPLE),'sound-play':('circle',PURPLE),'choose-sprite-hover':('circle',GREEN)}
def wrap(name, svg):
    svg=re.sub(r'<\?xml[^>]*\?>','',svg).strip()
    m=re.search(r'viewBox="([^"]+)"',svg)
    if m: vx,vy,vw,vh=[float(v) for v in m.group(1).replace(',',' ').split()]
    else:
        vw=float(re.search(r'width="([\d.]+)',svg).group(1)); vh=float(re.search(r'height="([\d.]+)',svg).group(1)); vx=vy=0
        svg=svg.replace('<svg','<svg viewBox="0 0 %g %g"'%(vw,vh),1)
    if name not in BG: return svg, vw, vh
    kind,col=BG[name]; pad=max(vw,vh)*(0.45 if kind=='circle' else 0.3); W=vw+2*pad; H=vh+2*pad
    if kind=='circle': W=H=max(W,H)
    back=('<circle cx="%g" cy="%g" r="%g" fill="%s"/>'%(W/2,H/2,W/2,col)) if kind=='circle' else ('<rect width="%g" height="%g" rx="%g" fill="%s"/>'%(W,H,min(W,H)*0.2,col))
    inner=re.sub(r'\s(width|height)="[^"]*"','',svg.split('>',1)[0],count=2)+'>'+svg.split('>',1)[1]
    inner=inner.replace('<svg','<svg x="%g" y="%g" width="%g" height="%g"'%((W-vw)/2,(H-vh)/2,vw,vh),1)
    return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 %g %g" width="%g" height="%g">%s%s</svg>'%(W,H,W,H,back,inner), W, H
for f in sorted(glob.glob(SRC+'*.svg')):
    name=os.path.basename(f)[:-4]
    out,W,H=wrap(name,open(f,encoding='utf-8').read())
    sv=R+'svg/icon-'+name+'.svg'; open(sv,'w',encoding='utf-8').write(out)
    subprocess.run(['rsvg-convert','-h','160','-o',R+'icon-'+name+'.png',sv],check=True)
for r in rows:
    if os.path.exists(R+'svg/'+r['file'][:-4]+'.svg'): r['svg']='svg/'+r['file'][:-4]+'.svg'
json.dump(rows,open(R+'icons.json','w'),indent=1,ensure_ascii=False)
print('sharp SVG versions:',len(glob.glob(SRC+'*.svg')))
