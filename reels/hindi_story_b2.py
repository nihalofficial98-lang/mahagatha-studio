"""Storyboards for batch 2 (reel33-reel47), read by reels/hindi_director.py.
S(sentence, word offset, set_piece kind, palette, characters, props, camera, meaning, ..., sp=set_piece options).
Every shot uses a hand-made set_piece place; props sit behind or beside the actors, never in front of them."""
def C(who,x=640,s=.9,pose='stand',emo='calm',flip=1,face=.44,y=690,**kw):
    d=dict(who=who,x=x,y=y,s=s,_face=face,flip=flip,pose=pose,emo=emo,look=700);d.update(kw);return d
def F(k,x,y,w,m,a=.8,b=False,word=None,**kw):return dict(k=k,x=x,y=y,w=w,m=m,a=a,b=b,word=word,kw=kw)
def N(word,text,x=640,y=150,size=34):return dict(name=True,word=word,text=text,x=x,y=y,size=size)
def S(s,o=0,kind='kailash_puja',pal='indigo',chars=(),fx=(),cam='dl',mean='',emo=None,theme='hills',vert=None,sp=None):
    return dict(s=s,o=o,kind=kind,pal=pal,chars=list(chars),fx=list(fx),cam=cam,mean=mean,emo=emo,theme=theme,vert=vert,sp=sp)
RAYS=lambda m='soft golden light falling on the scene',a=.45:F('divine_rays',640,330,520,m,a,True)
BOLT=lambda:F('lightning_forks',640,260,560,'a thin bolt of lightning far up in the sky',.8,True)
LING=lambda x=820,g=.8,m='a Shivling on the ground beside him':F('lingam',x,650,150,m,.95,False,glow=g)
BEAM=lambda m='a beam of light from the sky',a=.6:F('light_beam',640,300,420,m,a,True)
HALO=lambda m='a ring of light behind his head',a=.6:F('halo_ring',640,330,360,m,a,True)
OM=lambda m='a soft Om glowing in the air',a=.6:F('om_symbol',640,280,220,m,a,True)
STRAW=lambda x=800,m='one thin dry blade of grass (a tinka) lying on the ground':F('straw',x,668,120,m,.95,False,glow=.6)
DIM=lambda d=.55,lamps=((150,140),):{'dim':d,'lampGlow':[list(l) for l in lamps]}
L,R=dict(flip=1),dict(flip=-1)
STORY2={}
# ---------------------------------------------------------------- reel 33: the thief Gunanidhi who became Kubera
STORY2['reel33']=[
 S(0,0,'shrine_hall','indigo',[C('gunanidhi',600,1.0,'sneak','fear')],[N('गुणनिधि','गुणनिधि')],'reveal','the thief Gunanidhi creeps into a dark temple at night',sp=DIM(.55,((170,130),))),
 S(0,7,'vaikuntha','gold',[C('kubera',640,1.0,'stand','pride')],[N('कुबेर','कुबेर'),F('gems',820,650,200,'heaps of jewels beside Kubera, god of wealth',.95),RAYS('golden light on the god of wealth')],'push','the same thief later becomes Kubera, god of wealth',emo='pride'),
 S(1,0,'ashram_home','brown',[C('gunanidhi',560,.95,'sneak','joy'),C('rishi1',800,.85,'stand','doubt',**R)],[],'dl','a brahmin son who gambles and steals while his father watches'),
 S(2,0,'ashram_home','brown',[C('rishi1',520,.9,'point','anger'),C('gunanidhi',780,.9,'flee','sad',**R)],[],'shake','the angry father throws Gunanidhi out of the house',emo='anger'),
 S(3,0,'city_gate','indigo',[C('gunanidhi',640,1.0,'stand','sad')],[],'push','alone and hungry at night: it is the night of Shivratri',sp={'dim':.45},emo='sad'),
 S(4,0,'shrine_hall','indigo',[C('gunanidhi',560,1.0,'sneak','fear')],[LING(780,.5,'the Shivling in the dark temple')],'dr','Gunanidhi sneaks into the Shiva temple to steal the offering',sp=DIM(.55,((200,130),))),
 S(5,0,'shrine_hall','indigo',[C('gunanidhi',600,1.0,'stand','doubt')],[LING(800,.3,'the Shivling almost lost in the dark')],'push','the lamp is about to go out and he can see nothing',sp=DIM(.75,((190,140),)),emo='doubt'),
 S(6,0,'shrine_hall','indigo',[C('gunanidhi',600,1.0,'kneel','calm')],[F('burnt_cloth',760,650,110,'a strip torn from his own cloth to make a wick',.9)],'push','he tears his own cloth to make a new wick for the lamp',sp=DIM(.6,((170,140),))),
 S(6,8,'shrine_hall','gold',[C('gunanidhi',600,1.0,'kneel','joy')],[LING(800,1.0,'the Shivling lit up by the lamp he lit again'),RAYS('warm lamp light filling the temple',.4)],'pull','the lamp burns bright again and lights up the Shivling',sp=DIM(.15,((170,140),)),emo='joy'),
 S(7,0,'shrine_hall','gold',[C('gunanidhi',520,1.0,'run','fear'),C('villager',800,.85,'point','anger',**R)],[],'shake','he grabs the offering and runs as people wake up',emo='fear'),
 S(8,0,'city_gate','indigo',[C('gunanidhi',640,.95,'fall','pain'),C('villager',820,.85,'raise','anger',**R)],[],'shake','the guards catch him and kill him',sp={'dim':.4},emo='pain'),
 S(9,0,'banyan_night','indigo',[C('yamaduta',560,1.0,'lunge','anger'),C('gana',800,.95,'raise','anger',**R)],[],'shake','Yama messengers come for his soul, and Shiva ganas arrive too',emo='anger'),
 S(10,0,'kailash_puja','indigo',[C('gana',560,.95,'point','calm'),C('gunanidhi',800,.9,'namaste','surprise',**R)],[],'dl','the ganas explain what he did without knowing it'),
 S(10,9,'shrine_hall','gold',[],[LING(640,1.0,'the Shivling glowing by the one lamp he lit'),RAYS('the light of the lamp he lit on Shivratri',.45)],'push','fasting, staying awake and lighting a lamp on Shivratri',sp=DIM(.2,((150,130),))),
 S(11,0,'tulsi_court','gold',[C('gunanidhi',640,1.0,'stand','pride')],[RAYS('a royal golden light',.4)],'tilt','by this deed of lighting the lamp he is born again as a king',emo='pride'),
 S(11,10,'vaikuntha','gold',[C('kubera',640,1.0,'stand','joy')],[F('gems',820,650,200,'jewels shining beside Kubera',.95),HALO('a ring of light behind Kubera')],'pull','and in the life after that he becomes Kubera',emo='joy'),
 S(12,0,'shrine_hall','gold',[C('gunanidhi',600,1.0,'kneel','devotion')],[LING(800,.9,'the Shivling beside the lamp he lit')],'dr','the thief who tore his cloth to light one lamp',sp=DIM(.35,((170,140),)),emo='devotion'),
 S(12,12,'vaikuntha','gold',[C('kubera',640,1.0,'stand','calm')],[F('gems',820,650,200,'jewels beside the god of wealth',.95),RAYS('golden light over Kubera',.45)],'end','Shiva made that thief Kubera, the god of wealth',emo='calm')]
# ---------------------------------------------------------------- reel 34: Andhaka, Shiva's son who fought Shiva
STORY2['reel34']=[
 S(0,0,'battlefield','ember',[C('andhaka',640,1.0,'lunge','rage')],[N('अंधक','अंधक')],'reveal','Andhaka charges into battle',emo='rage'),
 S(0,8,'battlefield','ember',[C('shiva',520,.9,'raise','anger'),C('andhaka',790,.9,'lunge','rage',**R)],[BOLT()],'shake','Andhaka fights his own father Shiva',emo='anger'),
 S(1,0,'kailash_puja','indigo',[C('shiva',540,.9,'sitpray','calm'),C('parvati',790,.9,'open','joy',**R)],[],'dl','in play Parvati covers the eyes of Shiva',emo='joy'),
 S(2,0,'kailash_puja','indigo',[C('parvati',640,.95,'stand','surprise')],[],'push','the whole world falls into darkness',sp={'dim':.8},emo='surprise'),
 S(3,0,'kailash_puja','indigo',[C('andhaka_child',640,1.0,'stand','fear')],[RAYS('a faint light on a child born in the dark',.35)],'push','in that darkness a child is born from the sweat of Shiva',sp={'dim':.6},emo='fear'),
 S(4,0,'kailash_puja','indigo',[C('andhaka_child',640,1.0,'stand','doubt')],[N('अंधक','अंधक')],'push','the child is blind, so he is named Andhaka',sp={'dim':.5},emo='doubt'),
 S(5,0,'demon_hall','ember',[C('hiranyaksha',640,1.0,'stand','sad')],[N('हिरण्याक्ष','हिरण्याक्ष')],'dl','the demon Hiranyaksha has no son',emo='sad'),
 S(5,8,'kailash_puja','indigo',[C('shiva',520,.9,'open','calm'),C('hiranyaksha',780,.85,'namaste','joy',**R),C('andhaka_child',650,.7,'stand','calm')],[],'dr','Shiva gives the child Andhaka to Hiranyaksha'),
 S(6,0,'demon_hall','ember',[C('andhaka',640,1.0,'raise','pride'),C('asura1',430,.7,'kneel','calm'),C('asura2',850,.7,'kneel','calm',**R)],[],'tilt','Andhaka grows up and becomes king of the demons',emo='pride'),
 S(7,0,'demon_hall','ember',[C('andhaka',640,1.0,'stand','doubt')],[],'push','he does not know who his real parents are',emo='doubt'),
 S(8,0,'demon_hall','ember',[C('asura1',520,.9,'point','pride'),C('andhaka',790,.95,'stand','surprise',**R)],[],'dl','his ministers tell him about the beauty of Parvati'),
 S(8,14,'demon_hall','ember',[C('andhaka',640,1.0,'raise','pride')],[],'push','he wants to make Parvati his queen',emo='pride'),
 S(9,0,'battlefield','ember',[C('andhaka',560,1.0,'run','rage'),C('asura1',780,.8,'run','rage'),C('asura2',380,.75,'run','rage')],[],'shake','Andhaka climbs Kailash with his whole army',emo='rage'),
 S(10,0,'battlefield','ember',[C('shiva',520,.95,'raise','anger'),C('andhaka',790,.95,'fall','pain',**R)],[BOLT()],'shake','Shiva lifts Andhaka up on his trident',emo='anger'),
 S(11,0,'battlefield','indigo',[C('andhaka',640,1.0,'fall','grief')],[],'push','hanging on the trident for a long time, his pride breaks',emo='grief'),
 S(12,0,'kailash_puja','indigo',[C('andhaka',640,.85,'kneel','shame'),C('shiva',450,.85,'stand','calm'),C('parvati',830,.85,'stand','calm',**R)],[RAYS('a soft light over the family',.4)],'pull','he understands Shiva is his father and Parvati his mother',emo='shame'),
 S(13,0,'kailash_puja','indigo',[C('andhaka',600,.9,'namaste','grief'),C('shiva',820,.9,'stand','calm',**R)],[],'push','Andhaka asks Shiva to forgive him',emo='grief'),
 S(14,0,'kailash_puja','gold',[C('shiva',560,.95,'open','calm'),C('andhaka',800,.85,'kneel','devotion',**R)],[RAYS('a warm light of forgiveness',.45)],'tilt','Shiva forgives him',emo='calm'),
 S(15,0,'battlefield','ember',[C('andhaka',640,1.0,'lunge','rage')],[],'dl','the Andhaka who came to fight his own father',emo='rage'),
 S(15,12,'kailash_puja','gold',[C('andhaka',600,.95,'namaste','devotion'),C('gana',400,.75,'stand','calm'),C('shiva',830,.9,'stand','calm',**R)],[RAYS('golden light on Kailash',.45)],'end','in the end he stays with Shiva as chief of the ganas',emo='devotion')]
# ---------------------------------------------------------------- reel 35: Dadhichi, whom the Sudarshan chakra could not touch
STORY2['reel35']=[
 S(0,0,'battlefield','indigo',[C('dadhichi',560,1.0,'stand','calm'),C('vishnu',800,.9,'throw','anger',**R)],[N('दधीचि','दधीचि'),F('sudarshan_chakra',690,420,110,'the Sudarshan chakra spinning toward the sage',.9,True)],'reveal','Vishnu throws the Sudarshan chakra at the sage Dadhichi'),
 S(0,10,'battlefield','indigo',[C('dadhichi',640,1.0,'stand','calm')],[F('sudarshan_chakra',800,380,100,'the chakra stopped and dim in the air beside him',.4,True)],'push','the chakra cannot even touch him'),
 S(1,0,'tulsi_court','gold',[C('dadhichi',540,.95,'open','joy'),C('kshuva',790,.95,'open','joy',**R)],[N('क्षुव','क्षुव')],'dl','Dadhichi and King Kshuva are close friends',emo='joy'),
 S(2,0,'tulsi_court','gold',[C('dadhichi',540,.95,'point','anger'),C('kshuva',790,.95,'point','anger',**R)],[],'push','they argue: who is greater, a king or a brahmin',emo='anger'),
 S(3,0,'tulsi_court','ember',[C('kshuva',560,1.0,'throw','rage'),C('dadhichi',800,.9,'fall','pain',**R)],[],'shake','in anger Kshuva strikes Dadhichi with his vajra',emo='rage'),
 S(4,0,'tulsi_court','ember',[C('dadhichi',640,1.0,'fall','pain')],[],'push','Dadhichi falls wounded to the ground',emo='pain'),
 S(5,0,'ashram_home','brown',[C('shukracharya',540,.95,'raise','calm'),C('dadhichi',790,.9,'kneel','calm',**R)],[F('divine_rays',790,330,300,'a healing glow from the mantra',.7,True)],'dr','Shukracharya heals him with the Mrityunjaya mantra'),
 S(6,0,'deep_forest','teal',[C('dadhichi',640,1.0,'sitpray','devotion')],[OM('a soft Om over his long prayer')],'push','Dadhichi prays hard to Shiva',emo='devotion'),
 S(7,0,'kailash_puja','indigo',[C('shiva',540,.95,'open','calm'),C('dadhichi',800,.9,'namaste','devotion',**R)],[RAYS('divine light as Shiva appears',.45)],'tilt','Shiva gives a boon: bones as hard as vajra'),
 S(7,9,'kailash_puja','gold',[C('dadhichi',640,1.0,'stand','pride')],[HALO('a ring of light: no one can kill him now')],'push','no one will be able to kill him',emo='pride'),
 S(8,0,'tulsi_court','ember',[C('dadhichi',540,1.0,'lunge','anger'),C('kshuva',800,.9,'fall','fear',**R)],[],'shake','Dadhichi kicks Kshuva on the head',emo='anger'),
 S(8,12,'tulsi_court','ember',[C('kshuva',540,.95,'throw','rage'),C('dadhichi',800,.95,'stand','calm',**R)],[HALO('a ring of light around the unhurt sage',.5)],'push','this time the vajra cannot hurt him at all',emo='calm'),
 S(9,0,'vaikuntha','gold',[C('kshuva',540,.9,'plead','fear'),C('vishnu',790,.95,'stand','calm',**R)],[],'dl','Kshuva runs to Vishnu for help',emo='fear'),
 S(10,0,'ashram_home','brown',[C('rishi3',540,.95,'plead','calm'),C('dadhichi',790,.95,'stand','calm',**R)],[],'dr','Vishnu comes as a brahmin and asks Dadhichi to bow'),
 S(10,11,'ashram_home','brown',[C('dadhichi',640,1.0,'point','doubt')],[],'push','but Dadhichi knows who he really is',emo='doubt'),
 S(11,0,'battlefield','indigo',[C('vishnu',560,.95,'throw','anger'),C('dadhichi',800,.95,'stand','calm',**R)],[F('sudarshan_chakra',680,420,110,'the Sudarshan chakra flying',.9,True)],'shake','the fight starts and Vishnu throws his chakra',emo='anger'),
 S(12,0,'battlefield','indigo',[C('dadhichi',640,1.0,'stand','calm')],[F('sudarshan_chakra',800,380,100,'the chakra dim and useless near him',.35,True)],'push','near Dadhichi the chakra becomes useless'),
 S(13,0,'vaikuntha','gold',[C('brahma',640,.95,'raise','calm')],[RAYS('a calm light as Brahma stops the fight',.45)],'tilt','Brahma comes and ends the quarrel'),
 S(13,10,'tulsi_court','gold',[C('kshuva',560,.9,'kneel','shame'),C('dadhichi',800,.95,'stand','calm',**R)],[],'dl','Kshuva bows his head before Dadhichi',emo='shame'),
 S(14,0,'battlefield','indigo',[C('dadhichi',640,1.0,'stand','calm')],[F('sudarshan_chakra',800,380,100,'the great chakra, harmless beside him',.4,True)],'push','the chakra that no one escapes could not touch him'),
 S(14,12,'kailash_puja','gold',[C('shiva',640,1.0,'stand','calm')],[RAYS('golden light on Shiva who gave the boon',.45)],'end','because of one boon from Shiva')]
# ---------------------------------------------------------------- reel 36: the yaksha's straw
STORY2['reel36']=[
 S(0,0,'meadow','dawn',[C('yaksha',560,1.0,'point','calm')],[STRAW(780)],'reveal','a small straw lying on the ground before a yaksha'),
 S(0,5,'meadow','ember',[C('agni',560,1.0,'lunge','anger')],[STRAW(780,'the straw that fire cannot burn')],'shake','Agni cannot burn it, Vayu cannot move it',emo='anger'),
 S(0,17,'kailash_puja','gold',[C('shiva',640,1.0,'stand','calm')],[RAYS('soft light on Shiva who placed the straw',.45)],'push','because Shiva himself put that straw there'),
 S(1,0,'indra_sky','gold',[C('indra',640,1.0,'raise','pride'),C('agni',420,.75,'stand','pride'),C('vayu',860,.75,'stand','pride',**R)],[],'tilt','the gods win the war and become very proud',emo='pride'),
 S(2,0,'indra_sky','gold',[C('indra',640,1.0,'stand','pride')],[],'push','each thinks the win came from his own power',emo='pride'),
 S(3,0,'meadow','dawn',[C('yaksha',640,1.0,'stand','calm')],[N('यक्ष','यक्ष'),HALO('a quiet glow around the stranger',.5)],'reveal','a strange yaksha appears in front of them'),
 S(4,0,'meadow','dawn',[C('yaksha',560,1.0,'point','calm')],[STRAW(780)],'push','the yaksha puts a straw down: show your power'),
 S(5,0,'meadow','ember',[C('agni',560,1.0,'lunge','rage')],[STRAW(780,'the straw untouched by the fire god')],'shake','first Agni comes and uses all his power',emo='rage'),
 S(6,0,'meadow','ember',[C('agni',600,1.0,'stand','surprise')],[STRAW(800)],'push','the straw does not even burn',emo='surprise'),
 S(7,0,'meadow','teal',[C('vayu',560,1.0,'lunge','rage')],[STRAW(780,'the straw not moving in the storm')],'shake','then Vayu blows a very strong storm',emo='rage'),
 S(8,0,'meadow','teal',[C('vayu',600,1.0,'stand','surprise')],[STRAW(800)],'push','the straw does not move from its place',emo='surprise'),
 S(9,0,'meadow','dusk' if False else 'teal',[C('agni',540,.9,'stand','shame'),C('vayu',790,.9,'stand','shame',**R)],[],'dl','both gods go back ashamed',emo='shame'),
 S(10,0,'meadow','dawn',[C('indra',640,1.0,'stand','surprise')],[BEAM('a thin beam where the yaksha vanished',.5)],'push','Indra comes, and the yaksha disappears',emo='surprise'),
 S(11,0,'meadow','gold',[C('parvati',640,1.0,'open','calm')],[N('उमा','उमा देवी'),RAYS('golden light as Uma appears',.45)],'tilt','Uma Devi appears: that yaksha was Shiva'),
 S(12,0,'indra_sky','gold',[C('indra',640,.95,'namaste','devotion'),C('agni',420,.75,'namaste','devotion'),C('vayu',860,.75,'namaste','devotion',**R)],[],'pull','the gods see all their power comes from Shiva',emo='devotion'),
 S(13,0,'meadow','dawn',[C('yaksha',560,1.0,'stand','calm')],[STRAW(780,'the straw fire could not burn and wind could not move')],'push','the straw Agni could not burn and Vayu could not move'),
 S(13,15,'kailash_puja','gold',[C('shiva',640,1.0,'stand','calm')],[RAYS('golden light on Shiva',.45)],'end','Shiva put it there to break the pride of the gods')]
# ---------------------------------------------------------------- reel 37: Grihapati, the boy meant to be struck by lightning
STORY2['reel37']=[
 S(0,0,'kashi_ghat','indigo',[C('grihapati',640,1.0,'sitpray','calm')],[N('गृहपति','गृहपति'),BOLT()],'reveal','the boy Grihapati prays while lightning flashes far in the sky'),
 S(0,11,'kashi_ghat','indigo',[C('grihapati',640,1.0,'stand','fear')],[BOLT()],'push','at twelve, lightning or fire is meant to strike him',emo='fear'),
 S(1,0,'ashram_home','brown',[C('vishvanara',540,.95,'stand','joy'),C('grihapati',780,1.0,'stand','joy',**R)],[N('विश्वानर','विश्वानर')],'dl','Grihapati is the son of the sage Vishvanara',emo='joy'),
 S(2,0,'ashram_home','brown',[C('vishvanara',540,.95,'sitpray','devotion'),C('villager_w',790,.9,'sitpray','devotion',**R)],[OM('an Om over the prayer of the parents')],'dr','his parents got him by praying to Shiva',emo='devotion'),
 S(3,0,'ashram_home','brown',[C('narada',540,.95,'point','calm'),C('vishvanara',790,.95,'stand','fear',**R)],[N('नारद','नारद')],'dl','Narada comes and warns the family'),
 S(3,9,'ashram_home','indigo',[C('grihapati',640,1.0,'stand','fear')],[BOLT()],'push','in his twelfth year lightning or fire will come for him',emo='fear'),
 S(4,0,'ashram_home','brown',[C('vishvanara',540,.95,'stand','grief'),C('villager_w',790,.9,'stand','grief',**R)],[],'push','hearing this the parents cry',emo='grief'),
 S(5,0,'kashi_ghat','dawn',[C('grihapati',600,1.0,'stand','calm')],[LING(800,.7,'a Shivling on the ghat at Kashi')],'dl','Grihapati is not afraid and goes to Kashi'),
 S(5,8,'kashi_ghat','dawn',[C('grihapati',600,1.0,'sitpray','devotion')],[LING(800,.9,'the Shivling he worships every day')],'push','he worships the Shivling there',emo='devotion'),
 S(6,0,'kashi_ghat','indigo',[C('indra',640,1.0,'raise','pride',prop='vajra')],[N('इंद्र','इंद्र'),BOLT()],'tilt','in the twelfth year Indra comes with his vajra',emo='pride'),
 S(7,0,'kashi_ghat','indigo',[C('indra',540,.95,'open','pride'),C('grihapati',790,.9,'stand','calm',**R)],[],'dl','Indra says: ask me for a boon'),
 S(8,0,'kashi_ghat','indigo',[C('grihapati',640,1.0,'namaste','devotion')],[LING(820,.8,'the Shivling he wants above all')],'push','Grihapati says: I want only Shiva',emo='devotion'),
 S(9,0,'kashi_ghat','ember',[C('indra',540,1.0,'raise','anger'),C('grihapati',790,.9,'stand','fear',**R)],[BOLT()],'shake','Indra gets angry and raises his vajra',emo='anger'),
 S(10,0,'kashi_ghat','indigo',[C('grihapati',640,1.0,'fall','fear')],[],'shake','the boy faints in fear',emo='fear'),
 S(11,0,'kashi_ghat','gold',[C('shiva',540,1.0,'open','calm'),C('grihapati',790,.85,'kneel','surprise',**R)],[RAYS('divine light as Shiva appears',.45)],'tilt','Shiva appears and lifts him up'),
 S(12,0,'kashi_ghat','gold',[C('shiva',640,1.0,'open','calm')],[HALO('a ring of light around Shiva')],'push','now neither lightning nor fire can touch you'),
 S(13,0,'kashi_ghat','indigo',[C('grihapati',640,1.0,'stand','calm')],[BOLT()],'dl','the Grihapati on whom lightning or fire was to fall'),
 S(13,10,'kashi_ghat','ember',[C('grihapati',640,1.0,'stand','pride')],[HALO('a fiery ring of light behind the new lord of fire',.7),RAYS('a warm fire-coloured light',.45)],'end','Shiva made him lord of the direction of fire',emo='pride')]
# ---------------------------------------------------------------- reel 38: Mahananda leaps into fire for her word
STORY2['reel38']=[
 S(0,0,'dance_hall','ember',[C('mahananda',640,1.0,'lunge','fear')],[N('महानंदा','महानंदा')],'reveal','Mahananda leaps toward a burning fire',sp={'fire':.8},emo='fear'),
 S(0,8,'dance_hall','ember',[C('mahananda',640,1.0,'stand','devotion')],[],'push','she does it to keep her word to a stranger',sp={'fire':.6},emo='devotion'),
 S(1,0,'dance_hall','gold',[C('mahananda',640,1.0,'namaste','devotion')],[RAYS('warm light in her dance hall',.4)],'tilt','Mahananda of Nandigram, a great devotee of Shiva',emo='devotion'),
 S(2,0,'dance_hall','gold',[C('mahananda',620,1.0,'open','joy'),C('monkey',440,1.0,'stand','joy'),C('rooster',830,1.0,'stand','joy',**R)],[],'dl','her monkey and rooster dance in Shiva name',emo='joy'),
 S(3,0,'dance_hall','gold',[C('merchant',540,1.0,'stand','calm'),C('mahananda',790,.95,'stand','surprise',**R)],[F('lingam',640,620,120,'a shining Shivling made of jewels',.95,False,glow=1.0)],'dr','a merchant comes with a shining jewelled Shivling'),
 S(4,0,'dance_hall','gold',[C('mahananda',640,1.0,'stand','joy')],[F('gems',820,650,160,'the jewels of the Shivling sparkling',.9)],'push','Mahananda loves the Shivling',emo='joy'),
 S(5,0,'dance_hall','gold',[C('merchant',540,1.0,'point','calm'),C('mahananda',790,.95,'stand','doubt',**R)],[],'dl','the merchant says: be my wife for three days for it'),
 S(6,0,'dance_hall','gold',[C('mahananda',640,1.0,'namaste','calm')],[],'push','Mahananda gives her word'),
 S(7,0,'dance_hall','gold',[C('merchant',540,1.0,'open','calm'),C('mahananda',790,.95,'stand','calm',**R)],[LING(660,1.0,'the jewelled Shivling placed in her dance hall')],'dr','this Shivling is my life, and she keeps it in her dance hall'),
 S(8,0,'dance_hall','ember',[C('mahananda',640,1.0,'flee','fear')],[],'shake','that night the dance hall catches fire',sp={'fire':.9},emo='fear'),
 S(9,0,'dance_hall','ember',[C('merchant',640,1.0,'lunge','grief')],[],'shake','without the Shivling I will not live: he jumps into the fire',sp={'fire':1},emo='grief'),
 S(10,0,'dance_hall','ember',[C('mahananda',640,1.0,'stand','sad')],[],'push','for three days I am his wife, I will not break my word',sp={'fire':.7},emo='sad'),
 S(11,0,'dance_hall','ember',[C('mahananda',640,1.0,'lunge','devotion')],[],'shake','and she jumps into the fire too',sp={'fire':1},emo='devotion'),
 S(12,0,'dance_hall','gold',[C('shiva',640,1.0,'stand','calm')],[RAYS('divine light inside the fire',.45)],'tilt','Shiva appears from the middle of the fire',sp={'fire':.8}),
 S(12,7,'dance_hall','gold',[C('shiva',540,1.0,'open','calm'),C('mahananda',800,.9,'namaste','surprise',**R)],[],'push','that merchant was Shiva himself',sp={'fire':.5}),
 S(13,0,'dance_hall','ember',[C('mahananda',640,1.0,'lunge','devotion')],[],'dl','Mahananda chose the fire for her word',sp={'fire':.9},emo='devotion'),
 S(13,9,'dance_hall','gold',[C('mahananda',560,.95,'namaste','devotion'),C('shiva',800,1.0,'stand','calm',**R)],[RAYS('golden light in the fire',.45)],'end','in that same fire she found Shiva',sp={'fire':.6},emo='devotion')]
# ---------------------------------------------------------------- reel 39: Pippalada and Shani
STORY2['reel39']=[
 S(0,0,'indra_sky','indigo',[C('pippalada',540,1.0,'point','anger'),C('shani',800,.9,'fall','fear',**R)],[N('पिप्पलाद','पिप्पलाद')],'reveal','in anger Pippalada knocks Shani down from the sky',emo='anger'),
 S(1,0,'ashram_home','brown',[C('dadhichi',640,1.0,'stand','calm')],[N('दधीचि','दधीचि')],'dl','Pippalada is the son of the sage Dadhichi'),
 S(2,0,'ashram_home','gold',[C('dadhichi',540,1.0,'open','devotion'),C('indra',790,.9,'namaste','calm',**R)],[RAYS('a sad golden light on the gift of his bones',.4)],'push','Dadhichi gives his bones to make the vajra of the gods',emo='devotion'),
 S(3,0,'ashram_home','brown',[C('villager_w',640,1.0,'stand','sad')],[],'push','Pippalada was still in his mother womb',emo='sad'),
 S(4,0,'deep_forest','teal',[C('villager_w',640,.95,'fall','grief')],[],'dl','his mother dies too',emo='grief'),
 S(4,9,'deep_forest','teal',[C('pippalada',640,.65,'stand','calm')],[N('पिप्पलाद','पिप्पलाद')],'tilt','the child grows under a peepal tree, so he is Pippalada'),
 S(5,0,'deep_forest','teal',[C('pippalada',640,1.0,'plead','grief')],[],'push','why did my father leave so early',emo='grief'),
 S(6,0,'indra_sky','gold',[C('indra',540,.95,'open','sad'),C('pippalada',790,.95,'stand','doubt',**R)],[N('शनि','शनि')],'dl','the gods say: Shani bad eye was on your father'),
 S(7,0,'indra_sky','ember',[C('pippalada',640,1.0,'stand','rage')],[],'push','Pippalada becomes very angry',emo='rage'),
 S(8,0,'indra_sky','indigo',[C('pippalada',540,1.0,'point','anger'),C('shani',800,.9,'stand','pride',**R)],[],'dr','he looks at Shani in the sky with anger',emo='anger'),
 S(9,0,'indra_sky','indigo',[C('shani',640,1.0,'fall','fear')],[],'shake','Shani falls down from the sky',emo='fear'),
 S(10,0,'indra_sky','gold',[C('indra',540,.95,'plead','fear'),C('pippalada',790,.95,'stand','anger',**R)],[],'dl','the gods beg Pippalada to forgive Shani',emo='fear'),
 S(11,0,'indra_sky','gold',[C('pippalada',640,1.0,'raise','calm')],[],'push','Pippalada lets Shani go on one condition'),
 S(12,0,'indra_sky','gold',[C('pippalada',540,1.0,'point','calm'),C('shani',800,.85,'kneel','fear',**R)],[],'dr','never trouble any child up to sixteen years'),
 S(13,0,'ashram_home','gold',[C('balak',540,1.0,'stand','joy'),C('balika',780,1.0,'stand','joy',**R)],[RAYS('a safe warm light over the children',.4)],'pull','since then Shani does not trouble small children',emo='joy'),
 S(14,0,'indra_sky','indigo',[C('pippalada',540,1.0,'point','anger'),C('shani',800,.9,'fall','fear',**R)],[],'dl','the Pippalada who knocked Shani from the sky'),
 S(14,12,'ashram_home','gold',[C('pippalada',640,1.0,'stand','calm'),C('balak',450,.9,'stand','joy'),C('balika',830,.9,'stand','joy',**R)],[RAYS('a gentle light over the sage and the children',.4)],'end','because of him small children stay safe from Shani',emo='joy')]
# ---------------------------------------------------------------- reel 40: Ghushma's son returns from the pond
STORY2['reel40']=[
 S(0,0,'lake_night','indigo',[C('ghushma',540,1.0,'stand','surprise'),C('ghushma_son',790,1.0,'stand','calm',**R)],[N('घुश्मा','घुश्मा')],'reveal','Ghushma son comes out of the pond alive',sp={'lingamX':150}),
 S(0,9,'lake_night','indigo',[C('ghushma_son',640,1.1,'stand','calm')],[BEAM('a beam of light over the pond',.5)],'push','the same pond he was thrown into',sp={'lingamX':150}),
 S(1,0,'ashram_home','brown',[C('sudharma',540,.95,'stand','sad'),C('sudeha',790,.95,'stand','sad',**R)],[N('सुदेहा','सुदेहा')],'dl','Sudharma and his wife Sudeha have no child',emo='sad'),
 S(2,0,'ashram_home','brown',[C('sudeha',540,.95,'open','calm'),C('ghushma',790,.95,'namaste','calm',**R)],[],'dr','Sudeha gets her younger sister Ghushma married to her husband'),
 S(3,0,'kashi_ghat','dawn',[C('ghushma',600,1.0,'sitpray','devotion')],[LING(800,.8,'small clay Shivlings she makes every day')],'push','every day Ghushma makes 101 clay Shivlings and worships them',emo='devotion'),
 S(3,12,'lake_night','dawn',[C('ghushma',640,1.0,'kneel','devotion')],[],'dl','and lets them float away in the pond',sp={'lingamX':160},emo='devotion'),
 S(4,0,'ashram_home','gold',[C('ghushma',560,1.0,'stand','joy'),C('ghushma_son',780,.8,'stand','joy',**R)],[RAYS('warm light on mother and son',.4)],'tilt','after some time Ghushma has a son',emo='joy'),
 S(5,0,'ashram_home','gold',[C('ghushma_son',640,1.4,'stand','joy')],[],'dl','the son grows up and gets married',emo='joy'),
 S(6,0,'ashram_home','indigo',[C('sudeha',640,1.0,'stand','anger')],[],'push','seeing this, jealousy grows in Sudeha heart',emo='anger'),
 S(7,0,'ashram_home','indigo',[C('sudeha',640,1.0,'sneak','anger')],[],'push','one night she kills the sleeping son',sp={'dim':.6},emo='anger'),
 S(7,10,'lake_night','indigo',[C('sudeha',640,1.0,'throw','anger')],[],'shake','and throws his body into the same pond',sp={'lingamX':160},emo='anger'),
 S(8,0,'ashram_home','brown',[C('sudharma',540,.95,'stand','grief'),C('villager_w',790,.9,'stand','grief',**R)],[],'dl','in the morning the whole house cries',emo='grief'),
 S(9,0,'ashram_home','brown',[C('ghushma',600,1.0,'sitpray','devotion')],[LING(800,.8,'the clay Shivlings she still worships')],'push','even that day Ghushma does not stop her prayer',emo='devotion'),
 S(10,0,'lake_night','dawn',[C('ghushma',640,1.0,'stand','calm')],[],'dr','after the prayer she goes to the pond',sp={'lingamX':160}),
 S(11,0,'lake_night','dawn',[C('ghushma_son',560,1.4,'stand','calm'),C('ghushma',800,1.0,'stand','surprise',**R)],[BEAM('light over the pond as the son walks out',.55)],'tilt','her son comes out of the pond alive',sp={'lingamX':-150},emo='surprise'),
 S(12,0,'ashram_home','gold',[C('shiva',540,1.0,'raise','anger'),C('sudeha',790,.85,'kneel','fear',**R)],[],'shake','Shiva appears to punish Sudeha',emo='anger'),
 S(12,13,'ashram_home','gold',[C('ghushma',560,1.0,'plead','calm'),C('shiva',800,1.0,'stand','calm',**R)],[],'dl','Ghushma says: please forgive my sister'),
 S(13,0,'shrine_hall','gold',[C('shiva',640,1.0,'stand','calm')],[LING(820,1.0,'the jyotirlinga of Grishneshwar'),N('घृष्णेश्वर','घृष्णेश्वर')],'tilt','Shiva stays there: Ghushmeshwar, today Grishneshwar'),
 S(14,0,'lake_night','dawn',[C('ghushma',640,1.0,'kneel','devotion')],[],'dl','the pond where Ghushma floated Shivlings every day',sp={'lingamX':160},emo='devotion'),
 S(14,10,'lake_night','dawn',[C('ghushma',560,1.0,'stand','joy'),C('ghushma_son',790,1.4,'stand','joy',**R)],[RAYS('warm light over mother and son at the pond',.45)],'end','that pond gave her son back to her alive',sp={'lingamX':-150},emo='joy')]
# ---------------------------------------------------------------- reel 41: Tripura, three flying cities and one arrow
STORY2['reel41']=[
 S(0,0,'sky_cities','indigo',[],[N('त्रिपुर','त्रिपुर')],'reveal','three cities called Tripura fly in the sky',sp={'align':0}),
 S(0,11,'battlefield','indigo',[C('shiva',640,1.0,'throw','anger')],[BOLT()],'push','only one arrow could bring them down',emo='anger'),
 S(1,0,'demon_hall','ember',[C('asura1',640,1.0,'stand','pride'),C('asura2',440,.85,'stand','pride'),C('asura3',840,.85,'stand','pride',**R)],[],'dl','the three sons of Tarakasura own the cities',emo='pride'),
 S(2,0,'vaikuntha','gold',[C('brahma',540,.95,'open','calm'),C('asura1',790,.9,'namaste','joy',**R)],[],'dr','they ask Brahma for three cities as a boon'),
 S(3,0,'sky_cities','gold',[],[],'push','one of gold, one of silver, one of iron',sp={'align':0}),
 S(4,0,'sky_cities','indigo',[],[],'dl','the three cities fly in different directions',sp={'align':.1}),
 S(5,0,'sky_cities','indigo',[],[],'push','once in a thousand years they come in one line',sp={'align':.6}),
 S(6,0,'sky_cities','gold',[],[],'tilt','only at that moment, with one arrow, can they be destroyed',sp={'align':1}),
 S(7,0,'battlefield','ember',[C('asura1',540,1.0,'lunge','rage'),C('deva_thin',800,.85,'flee','fear',**R)],[],'shake','proud of the boon, the brothers torment the gods',emo='rage'),
 S(8,0,'kailash_puja','indigo',[C('shiva',640,.95,'stand','calm'),C('deva_thin',460,.6,'kneel','fear'),C('deva_thin2',820,.6,'kneel','fear',**R)],[],'pull','the gods go to Shiva for shelter'),
 S(9,0,'battlefield','gold',[C('shiva',640,1.0,'stand','calm')],[RAYS('golden light on the new chariot',.45)],'tilt','a wonderful chariot is made for Shiva'),
 S(10,0,'battlefield','gold',[C('brahma',640,.95,'stand','calm')],[F('earth_globe',820,380,130,'the earth itself becoming the chariot',.8,True)],'dl','the earth is the chariot, sun and moon the wheels, Brahma the driver'),
 S(11,0,'battlefield','gold',[C('shiva',540,1.0,'raise','calm'),C('vishnu',800,.9,'stand','calm',**R)],[],'dr','Mount Meru the bow, Vasuki the string, Vishnu the arrow'),
 S(12,0,'sky_cities','gold',[C('shiva',640,1.0,'throw','anger')],[BOLT()],'shake','the cities line up and Shiva lets the arrow go',sp={'align':1},emo='anger'),
 S(13,0,'battlefield','ember',[],[F('ash_pile',640,640,360,'ashes of the three burnt cities',.9),RAYS('a pale light over the ashes',.35)],'push','all three cities burn to ash together'),
 S(14,0,'sky_cities','gold',[],[],'dl','three cities that had one chance in a thousand years',sp={'align':1}),
 S(14,14,'battlefield','gold',[C('shiva',640,1.0,'stand','pride')],[HALO('a ring of light behind Shiva')],'push','Shiva ended them in that moment with one arrow',emo='pride'),
 S(15,0,'kailash_puja','gold',[C('shiva',640,1.0,'stand','calm')],[N('त्रिपुरारी','त्रिपुरारी'),RAYS('golden light on Tripurari',.45)],'end','this is why Shiva is called Tripurari')]
# ---------------------------------------------------------------- reel 42: Supriya's call in Daruka's prison (Nageshwar)
STORY2['reel42']=[
 S(0,0,'prison','indigo',[C('merchant',600,1.0,'sitpray','devotion')],[N('सुप्रिय','सुप्रिय')],'reveal','Supriya prays inside the demon prison',sp={'lamp':1,'lampX':150},emo='devotion'),
 S(0,9,'prison','gold',[C('shiva',640,1.0,'stand','anger')],[F('ground_crack',640,672,420,'the prison floor cracking open',.9)],'shake','Shiva breaks out through the ground of Daruka prison',sp={'lamp':1,'lampX':-150},emo='anger'),
 S(1,0,'shrine_hall','gold',[C('merchant',640,1.0,'namaste','devotion')],[LING(820,.8,'the Shivling Supriya worships')],'tilt','Supriya is a great devotee of Shiva',emo='devotion'),
 S(2,0,'sea_boat','teal',[C('merchant',640,1.0,'stand','calm')],[],'dl','he crosses the sea in a boat with his friends',sp={'boatX':0}),
 S(3,0,'sea_boat','ember',[C('daruka',640,1.1,'lunge','rage')],[N('दारुक','दारुक')],'shake','the demon Daruka grabs their boat',sp={'boatX':0},emo='rage'),
 S(4,0,'prison','indigo',[C('daruka',540,1.05,'point','pride'),C('merchant',800,.85,'kneel','fear',**R)],[],'dl','Daruka locks them all in his prison',sp={'lamp':1,'lampX':200},emo='pride'),
 S(5,0,'prison','indigo',[C('merchant',600,1.0,'sitpray','devotion')],[LING(800,.7,'a Shivling he worships in the prison')],'push','even in prison Supriya does not stop his prayer',sp={'lamp':1,'lampX':-150},emo='devotion'),
 S(6,0,'prison','indigo',[C('merchant',540,1.0,'open','calm'),C('villager',790,.85,'namaste','devotion',**R)],[OM('Om glowing as the prisoners chant',.55)],'dr','he teaches the other prisoners Om Namah Shivaya',sp={'lamp':1,'lampX':150}),
 S(7,0,'prison','ember',[C('daruka',640,1.1,'lunge','anger')],[],'shake','Daruka comes with a weapon to kill Supriya',sp={'lamp':1,'lampX':-180},emo='anger'),
 S(8,0,'prison','indigo',[C('merchant',640,1.0,'sitpray','devotion')],[],'push','Supriya closes his eyes and calls Shiva',sp={'lamp':1,'lampX':150},emo='devotion'),
 S(9,0,'prison','gold',[],[F('ground_crack',640,672,420,'the ground splitting open',.9),LING(640,1.0,'a shining Shivling rising from the crack')],'shake','the ground splits and a shining Shivling rises',sp={'lamp':1,'lampX':200}),
 S(10,0,'prison','gold',[C('shiva',640,1.0,'stand','anger')],[RAYS('divine light as Shiva appears',.45)],'tilt','Shiva appears with it',sp={'lamp':1,'lampX':200},emo='anger'),
 S(11,0,'prison','gold',[C('shiva',540,1.0,'open','calm'),C('merchant',800,.95,'namaste','surprise',**R)],[F('astra',670,420,60,'the Pashupata weapon glowing as it is given',.9,True,kind='pashupata')],'dl','Shiva gives Supriya his Pashupata weapon',sp={'lamp':1,'lampX':-150}),
 S(12,0,'battlefield','indigo',[C('merchant',540,1.0,'throw','anger'),C('daruka',800,1.0,'fall','pain',**R)],[BOLT()],'shake','with that weapon Daruka whole army is destroyed',emo='anger'),
 S(13,0,'shrine_hall','gold',[C('shiva',640,1.0,'stand','calm')],[LING(820,1.0,'the jyotirlinga glowing')],'tilt','Shiva stays there as a jyotirlinga'),
 S(14,0,'prison','indigo',[C('merchant',640,1.0,'sitpray','devotion')],[],'dl','at one call from Supriya in the prison',sp={'lamp':1,'lampX':150},emo='devotion'),
 S(14,12,'shrine_hall','gold',[C('shiva',640,1.0,'stand','calm')],[LING(820,1.0,'the Nageshwar jyotirlinga'),N('नागेश्वर','नागेश्वर')],'end','Shiva stays there even today as Nageshwar')]
# ---------------------------------------------------------------- reel 43: Gurudruh, the hunter's unknowing Shivratri
STORY2['reel43']=[
 S(0,0,'lake_night','indigo',[C('hunter',640,1.0,'point','calm',prop='bow')],[N('गुरुद्रुह','गुरुद्रुह')],'reveal','the hunter Gurudruh waits by the pond all night',sp={'treeX':-150,'lingamX':140}),
 S(1,0,'ashram_home','brown',[C('hunter',540,1.0,'stand','sad',prop='bow'),C('villager_w',790,.9,'stand','sad',**R),C('balak',680,.7,'stand','sad')],[],'dl','he lives in the forest and his family is hungry',sp={'dim':.3},emo='sad'),
 S(2,0,'deep_forest','teal',[C('hunter',640,1.0,'stand','calm',prop='bow')],[],'dr','it is Shivratri, but he does not know it'),
 S(3,0,'deep_forest','teal',[C('hunter',640,1.0,'stand','sad',prop='bow')],[],'push','all day he finds no animal to hunt',emo='sad'),
 S(4,0,'lake_night','indigo',[C('hunter',640,1.0,'carry','calm')],[],'dl','at night he climbs a bel tree by the pond with a pot of water',sp={'treeX':-120,'lingamX':140}),
 S(5,0,'lake_night','indigo',[C('hunter',600,1.0,'sit','calm',prop='bow')],[],'push','under the tree is a Shivling he cannot see',sp={'treeX':-160,'lingamX':140}),
 S(6,0,'lake_night','indigo',[C('doe',640,1.0,'stand','calm')],[],'dr','a deer comes to drink water',sp={'treeX':-160}),
 S(7,0,'lake_night','indigo',[C('hunter',600,1.0,'point','anger',prop='bow')],[],'push','he pulls his bow string',sp={'treeX':-160,'lingamX':140},emo='anger'),
 S(7,8,'lake_night','indigo',[],[F('water_splash',640,640,120,'water drops falling on the Shivling',.9),RAYS('a soft light on the Shivling',.4)],'push','bel leaves and water fall on the Shivling below',sp={'treeX':-160,'lingamX':0}),
 S(8,0,'lake_night','indigo',[C('doe',640,1.0,'stand','sad')],[],'push','the deer says: let me meet my children, I will come back',sp={'treeX':-160},emo='sad'),
 S(9,0,'lake_night','indigo',[C('hunter',640,1.0,'stand','calm',prop='bow')],[],'dl','the hunter lets her go',sp={'treeX':-160,'lingamX':140}),
 S(10,0,'lake_night','indigo',[C('deer',560,1.0,'stand','calm'),C('doe',790,.9,'stand','calm',**R)],[],'dr','all night more deer come and promise to return',sp={'treeX':-160}),
 S(11,0,'lake_night','indigo',[C('hunter',600,1.0,'point','calm',prop='bow')],[LING(800,.8,'the Shivling getting bel leaves and water')],'push','each time, leaves and water fall on the Shivling',sp={'treeX':-160}),
 S(12,0,'lake_night','indigo',[C('hunter',640,1.0,'sit','sad')],[],'push','hungry and thirsty, the hunter stays awake all night',sp={'treeX':-160,'lingamX':140},emo='sad'),
 S(13,0,'lake_night','dawn',[C('deer',540,1.0,'stand','calm'),C('doe',780,.9,'stand','calm',**R)],[],'dl','in the morning the whole deer family really returns, ready to die',sp={'treeX':-160}),
 S(14,0,'lake_night','dawn',[C('hunter',640,1.0,'stand','grief')],[],'push','his heart melts and he puts his bow down',sp={'treeX':-160,'lingamX':140},emo='grief'),
 S(15,0,'lake_night','gold',[C('shiva',540,1.0,'open','calm'),C('hunter',800,.85,'kneel','surprise',**R)],[RAYS('divine light at dawn by the pond',.45)],'tilt','Shiva appears before the hunter',sp={'treeX':-160}),
 S(15,10,'ashram_home','gold',[C('rama',640,1.0,'stand','calm')],[N('राम','राम')],'push','in his next life Rama himself will come to his home'),
 S(16,0,'lake_night','indigo',[C('hunter',640,1.0,'point','calm',prop='bow')],[],'dl','the Gurudruh who sat in the tree to kill a deer',sp={'treeX':-150,'lingamX':140}),
 S(16,14,'ashram_home','gold',[C('rama',540,1.0,'open','joy'),C('hunter',790,1.0,'namaste','joy',**R)],[N('गुह','गुह'),RAYS('warm light on two friends',.45)],'end','one night of unknowing worship made him Guha, the friend of Rama',emo='joy')]
# ---------------------------------------------------------------- reel 44: Sudeva the hungry ghost and King Babhruvahana (Garuda Purana)
STORY2['reel44']=[
 S(0,0,'deep_forest','indigo',[C('preta',640,1.0,'stand','grief')],[N('सुदेव','सुदेव')],'reveal','Sudeva wanders the forest as a hungry ghost',sp={'dim':.45},emo='grief'),
 S(0,12,'deep_forest','indigo',[C('preta',640,1.0,'plead','pain')],[],'push','even after a life of kind deeds he is a starving ghost',sp={'dim':.5},emo='pain'),
 S(1,0,'deep_forest','teal',[C('babhruvahana',560,1.0,'run','calm',prop='bow'),C('deer',820,.9,'stand','fear',**R)],[N('बभ्रुवाहन','बभ्रुवाहन')],'dl','King Babhruvahana chases a deer into that forest'),
 S(2,0,'lake_night','indigo',[C('babhruvahana',640,1.0,'sit','calm')],[],'push','tired, he sits down by a pond',sp={'treeX':-170}),
 S(3,0,'lake_night','indigo',[C('babhruvahana',540,1.0,'stand','fear'),C('preta',800,1.0,'stand','grief',**R)],[],'shake','frightening ghosts come toward him',sp={'treeX':-170,'dim':.3},emo='fear'),
 S(4,0,'deep_forest','indigo',[C('preta',640,1.1,'plead','pain')],[],'push','the first ghost is only bones, suffering from hunger and thirst',sp={'dim':.45},emo='pain'),
 S(5,0,'lake_night','indigo',[C('babhruvahana',640,1.0,'point','doubt')],[],'dr','the king asks: who are you',sp={'treeX':-170},emo='doubt'),
 S(6,0,'lake_night','indigo',[C('preta',540,1.0,'namaste','grief'),C('babhruvahana',800,.95,'stand','calm',**R)],[],'dl','I was a merchant named Sudeva',sp={'treeX':-170},emo='grief'),
 S(7,0,'deep_forest','indigo',[C('preta',640,1.0,'stand','grief')],[],'push','I had no son to do my shraddha',sp={'dim':.45},emo='grief'),
 S(7,10,'deep_forest','indigo',[C('preta',640,1.0,'plead','pain')],[],'push','so I can neither eat nor drink',sp={'dim':.5},emo='pain'),
 S(8,0,'lake_night','indigo',[C('preta',540,1.0,'plead','grief'),C('babhruvahana',800,.95,'stand','calm',**R)],[],'dr','King, please do my shraddha',sp={'treeX':-170}),
 S(9,0,'lake_night','indigo',[C('babhruvahana',640,1.0,'namaste','calm')],[],'push','the king gives his word',sp={'treeX':-170}),
 S(10,0,'shrine_hall','gold',[C('babhruvahana',600,1.0,'sitpray','devotion')],[F('havan_kund',800,660,140,'the fire altar of the shraddha',.9)],'tilt','back at the palace he does Sudeva shraddha with full rites',emo='devotion'),
 S(11,0,'deep_forest','gold',[C('preta',640,1.0,'stand','joy')],[BEAM('a beam of light lifting the freed soul',.6)],'tilt','at that moment Sudeva is freed and goes to heaven',emo='joy'),
 S(12,0,'deep_forest','indigo',[C('preta',640,1.0,'stand','grief')],[],'dl','the Sudeva whose kind deeds could not save him from hunger',sp={'dim':.45},emo='grief'),
 S(12,12,'shrine_hall','gold',[C('babhruvahana',640,1.0,'namaste','calm')],[F('havan_kund',820,660,130,'the shraddha fire',.9),BEAM('light rising from the rite',.5)],'end','a stranger king shraddha set him free')]
# ---------------------------------------------------------------- reel 45: Gautama's straw and the cow (Trimbakeshwar)
STORY2['reel45']=[
 S(0,0,'drought','dawn',[C('gautama',540,1.0,'point','calm'),C('cow',800,1.0,'stand','calm',**R)],[N('गौतम','गौतम'),STRAW(690,'the blade of grass in the sage hand')],'reveal','the sage Gautama moves a cow with a blade of grass',sp={'ashram':1,'well':-200}),
 S(0,10,'drought','dawn',[C('cow',640,1.0,'fall','pain')],[],'shake','and the cow dies on the spot',sp={'ashram':1},emo='pain'),
 S(1,0,'drought','ember',[C('villager',640,1.0,'stand','sad')],[],'dl','once there was no rain on earth for a hundred years',sp={'sunX':120},emo='sad'),
 S(2,0,'drought','dawn',[C('gautama',600,1.0,'sitpray','devotion')],[OM('an Om over his prayer to Varuna')],'push','Gautama prays and gets a pit from Varuna',sp={'well':160},emo='devotion'),
 S(2,10,'drought','dawn',[C('gautama',560,1.0,'open','joy')],[F('water_splash',780,640,120,'water that never runs out',.9)],'dl','its water never runs out',sp={'well':200,'ashram':1},emo='joy'),
 S(3,0,'drought','ember',[C('gautama',540,.95,'stand','calm'),C('rishi1',800,.9,'stand','sad',**R)],[],'dr','Gautama has water, the other sages do not',sp={'well':-200,'ashram':1}),
 S(4,0,'drought','ember',[C('rishi1',540,.95,'stand','anger'),C('rishi2',790,.9,'stand','anger',**R)],[],'push','slowly the other sages become jealous',emo='anger'),
 S(5,0,'shrine_hall','gold',[C('rishi1',560,.95,'sitpray','anger')],[N('गणेश','गणेश जी')],'dl','they pray to Ganesha: drive Gautama out'),
 S(6,0,'drought','dawn',[C('cow',640,1.0,'stand','calm')],[],'dr','Ganesha becomes a weak cow and grazes in Gautama field',sp={'ashram':1}),
 S(7,0,'drought','dawn',[C('gautama',540,1.0,'point','calm'),C('cow',800,1.0,'stand','calm',**R)],[STRAW(690,'one blade of grass to move the cow')],'push','Gautama tries to move the cow with a blade of grass',sp={'ashram':1}),
 S(8,0,'drought','dawn',[C('cow',640,1.0,'fall','pain')],[],'shake','as soon as the grass touches it, the cow falls dead',sp={'ashram':1},emo='pain'),
 S(9,0,'drought','ember',[C('rishi1',540,.95,'point','anger'),C('gautama',800,.95,'stand','shame',**R)],[],'shake','the sages blame Gautama for killing a cow',emo='anger'),
 S(9,9,'drought','ember',[C('gautama',640,1.0,'stand','grief')],[],'dl','and throw him out of the ashram',emo='grief'),
 S(10,0,'deep_forest','teal',[C('gautama',640,1.0,'sitpray','grief')],[OM('an Om over his hard prayer')],'push','sad Gautama prays hard to Shiva',emo='grief'),
 S(11,0,'deep_forest','gold',[C('shiva',540,1.0,'open','calm'),C('gautama',800,.9,'namaste','surprise',**R)],[RAYS('divine light as Shiva appears',.45)],'tilt','Shiva says: you did no sin, it was the trick of the sages'),
 S(12,0,'deep_forest','gold',[C('gautama',640,1.0,'plead','devotion')],[],'push','Gautama asks: send Ganga here',emo='devotion'),
 S(13,0,'kashi_ghat','dawn',[C('gautama',640,1.0,'namaste','joy')],[RAYS('morning light on the new river',.45)],'dl','Ganga flows there as the Godavari river',sp={'sunX':-200},emo='joy'),
 S(13,8,'kashi_ghat','gold',[C('shiva',640,1.0,'stand','calm')],[N('त्र्यंबकेश्वर','त्र्यंबकेश्वर'),RAYS('golden light on Shiva by the river',.45)],'tilt','Shiva stays there as Trimbakeshwar',sp={'sunX':-200}),
 S(14,0,'drought','dawn',[C('gautama',540,1.0,'point','calm'),C('cow',800,1.0,'fall','pain',**R)],[STRAW(690,'the blade of grass that brought the blame')],'dl','the blade of grass that put the blame on Gautama',sp={'ashram':1}),
 S(14,10,'kashi_ghat','gold',[C('gautama',560,1.0,'namaste','devotion'),C('shiva',800,1.0,'stand','calm',**R)],[RAYS('golden light over the river',.45)],'end','after it he got both Ganga and Shiva',sp={'sunX':-200},emo='devotion')]
# ---------------------------------------------------------------- reel 46: Ravana and Vaidyanath
STORY2['reel46']=[
 S(0,0,'kailash_puja','ember',[C('ravana10',600,1.0,'sitpray','devotion')],[N('रावण','रावण'),F('havan_kund',830,660,140,'the fire altar of his offering',.9)],'reveal','Ravana offers his own heads into the fire to win Shiva',sp={'nolamps':1},emo='devotion'),
 S(1,0,'kailash_puja','indigo',[C('ravana10',640,1.0,'sitpray','devotion')],[OM('an Om over his long prayer')],'push','Ravana prays hard on the Himalaya',sp={'nolamps':1},emo='devotion'),
 S(2,0,'kailash_puja','ember',[C('ravana10',600,1.0,'raise','grief')],[F('havan_kund',830,660,140,'the fire altar burning',.9)],'shake','when Shiva does not come he starts cutting off his heads',sp={'nolamps':1},emo='grief'),
 S(3,0,'kailash_puja','ember',[C('ravana10',600,1.0,'raise','pain')],[F('havan_kund',830,660,140,'the fire altar',.9)],'push','nine heads are gone, he is about to cut the tenth',sp={'nolamps':1},emo='pain'),
 S(3,11,'kailash_puja','gold',[C('shiva',640,1.0,'stand','calm')],[RAYS('divine light as Shiva appears',.45)],'tilt','Shiva appears',sp={'nolamps':1}),
 S(4,0,'kailash_puja','gold',[C('shiva',540,1.0,'open','calm'),C('ravana10',800,.95,'kneel','surprise',**R)],[F('divine_rays',800,330,300,'a healing glow joining his heads back',.7,True)],'dl','like a doctor, Shiva joins all his heads back',sp={'nolamps':1}),
 S(5,0,'kailash_puja','gold',[C('ravana10',640,1.0,'point','pride')],[],'push','Ravana says: come with me to Lanka',sp={'nolamps':1},emo='pride'),
 S(6,0,'kailash_puja','gold',[C('shiva',540,1.0,'open','calm'),C('ravana10',800,.95,'stand','joy',**R)],[LING(670,1.0,'the Shivling Shiva gives Ravana')],'dr','Shiva gives him a Shivling',sp={'nolamps':1}),
 S(6,8,'kailash_puja','gold',[C('shiva',640,1.0,'point','calm')],[],'push','if you set it on the ground on the way, it will stay there',sp={'nolamps':1}),
 S(7,0,'meadow','dawn',[C('ravana10',600,1.0,'stand','joy')],[LING(800,.9,'the Shivling he carries to Lanka')],'dl','Ravana sets off for Lanka with the Shivling',emo='joy'),
 S(8,0,'meadow','dawn',[C('ravana10',640,1.0,'stand','doubt')],[],'push','on the way he needs to pee',emo='doubt'),
 S(9,0,'meadow','dawn',[C('ravana10',540,1.0,'point','calm'),C('villager',790,.85,'carry','surprise',**R)],[],'dr','he gives the Shivling to a cowherd standing nearby'),
 S(10,0,'meadow','dawn',[C('villager',640,1.0,'stand','fear')],[LING(820,.9,'the heavy Shivling set down on the ground')],'push','it is too heavy, so the cowherd puts it on the ground',emo='fear'),
 S(11,0,'meadow','ember',[C('ravana10',600,1.0,'raise','rage')],[LING(800,1.0,'the Shivling stuck fast in the ground')],'shake','the Shivling is stuck in the ground',emo='rage'),
 S(11,10,'meadow','ember',[C('ravana10',600,1.0,'lunge','rage')],[LING(800,1.0,'the Shivling that will not move')],'shake','with all his strength he cannot move it',emo='rage'),
 S(12,0,'shrine_hall','gold',[C('shiva',640,1.0,'stand','calm')],[LING(820,1.0,'the Vaidyanath jyotirlinga'),N('वैद्यनाथ','वैद्यनाथ')],'tilt','Shiva healed Ravana like a doctor, so the place is called Vaidyanath Dham'),
 S(13,0,'kailash_puja','ember',[C('ravana10',600,1.0,'sitpray','devotion')],[F('havan_kund',830,660,140,'the fire altar of his heads',.9)],'dl','the Ravana who won Shiva by offering his heads',sp={'nolamps':1},emo='devotion'),
 S(13,10,'meadow','dusk' if False else 'indigo',[C('ravana10',600,1.0,'stand','sad')],[LING(800,1.0,'the Shivling left behind')],'end','could not take him to Lanka',emo='sad')]
# ---------------------------------------------------------------- reel 47: Bhima, Kumbhakarna's son, and Bhimashankar
STORY2['reel47']=[
 S(0,0,'prison','ember',[C('bhima_asura',600,1.1,'lunge','rage')],[N('भीम','भीम'),LING(820,.8,'the clay Shivling he attacks')],'reveal','Bhima, son of Kumbhakarna, swings his sword at a Shivling',sp={'lamp':1,'lampX':-180},emo='rage'),
 S(0,10,'prison','gold',[C('shiva',640,1.0,'stand','anger')],[RAYS('divine light bursting from the Shivling',.45)],'shake','Shiva comes out of that same Shivling',sp={'lamp':1,'lampX':-180},emo='anger'),
 S(1,0,'deep_forest','teal',[C('bhima_asura',540,.9,'stand','calm'),C('villager_w',790,.9,'stand','sad',**R)],[N('कर्कटी','कर्कटी')],'dl','Bhima grows up in the forest with his mother Karkati'),
 S(2,0,'deep_forest','ember',[C('bhima_asura',640,1.1,'stand','rage')],[],'push','he learns Rama killed his father',emo='rage'),
 S(3,0,'deep_forest','ember',[C('bhima_asura',640,1.1,'raise','anger')],[],'push','Rama was an avatar of Vishnu, so he wants revenge on the gods',emo='anger'),
 S(4,0,'deep_forest','teal',[C('bhima_asura',540,1.0,'sitpray','calm'),C('brahma',800,.9,'open','calm',**R)],[],'tilt','by penance he gets great strength from Brahma'),
 S(5,0,'battlefield','ember',[C('bhima_asura',540,1.1,'lunge','rage'),C('deva_thin',800,.85,'flee','fear',**R)],[],'shake','then he defeats the gods',emo='rage'),
 S(6,0,'prison','indigo',[C('bhima_asura',540,1.1,'point','pride'),C('sudakshina',800,.9,'kneel','fear',**R)],[N('सुदक्षिण','सुदक्षिण')],'dl','he throws King Sudakshina of Kamarupa into prison',sp={'lamp':1,'lampX':200},emo='pride'),
 S(7,0,'prison','indigo',[C('sudakshina',640,1.0,'namaste','devotion')],[],'push','King Sudakshina is a devotee of Shiva',sp={'lamp':1,'lampX':-150},emo='devotion'),
 S(8,0,'prison','indigo',[C('sudakshina',600,1.0,'sitpray','devotion')],[LING(800,.8,'a clay Shivling he made in the prison')],'dr','in prison he makes a clay Shivling and prays',sp={'lamp':1,'lampX':-150},emo='devotion'),
 S(9,0,'prison','ember',[C('bhima_asura',640,1.1,'run','rage')],[],'shake','Bhima hears and comes with his sword in anger',sp={'lamp':1,'lampX':200},emo='rage'),
 S(10,0,'prison','ember',[C('bhima_asura',600,1.1,'throw','rage')],[LING(820,.8,'the clay Shivling under the sword')],'shake','he swings his sword at the Shivling',sp={'lamp':1,'lampX':-180},emo='rage'),
 S(11,0,'prison','gold',[C('shiva',640,1.0,'raise','anger')],[F('ground_crack',640,672,400,'the floor cracking as Shiva appears',.85),RAYS('divine light from the Shivling',.45)],'shake','Shiva comes out of the Shivling and the sword breaks',sp={'lamp':1,'lampX':-180},emo='anger'),
 S(12,0,'prison','ember',[C('bhima_asura',640,1.1,'fall','pain')],[F('ash_pile',800,650,200,'ash where the demon burned',.9)],'shake','one roar from Shiva burns Bhima to ash',sp={'lamp':1,'lampX':-180},emo='pain'),
 S(13,0,'prison','gold',[C('sudakshina',560,1.0,'namaste','devotion'),C('shiva',800,1.0,'stand','calm',**R)],[],'dl','at everyone prayer Shiva stays there',sp={'lamp':1,'lampX':-180},emo='devotion'),
 S(13,9,'shrine_hall','gold',[C('shiva',640,1.0,'stand','calm')],[LING(820,1.0,'the Bhimashankar jyotirlinga'),N('भीमाशंकर','भीमाशंकर')],'tilt','the place is called Bhimashankar'),
 S(14,0,'prison','ember',[C('bhima_asura',600,1.1,'throw','rage')],[LING(820,.8,'the Shivling he attacked')],'dl','the Bhima who swung his sword at the Shivling',sp={'lamp':1,'lampX':-180},emo='rage'),
 S(14,12,'prison','gold',[C('shiva',640,1.0,'stand','anger')],[F('ash_pile',820,650,200,'the ashes of Bhima',.9),RAYS('divine light',.45)],'end','Shiva came out of that Shivling and burned him to ash',sp={'lamp':1,'lampX':-180},emo='anger')]
