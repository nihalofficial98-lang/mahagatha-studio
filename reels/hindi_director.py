#!/usr/bin/env python3
"""Storyboard director for the Hindi Shiv Puran reels (29-32): python3 reels/hindi_director.py reel29
Every shot is written by hand below (who is on screen, what the place looks like, which props show the story beat),
then turned into reels/<id>/briefs.json (same format as the English reels). One or more shots per sentence."""
import sys,re,json
sys.path.insert(0,'/home/user/mahagatha-studio/reels');sys.path.insert(0,'/home/user/mahagatha-studio/studio')
from briefs_lib import *
import auto_briefs as AB
from hindi_scripts import SCRIPTS
KIND={'ujjain':'ujjain_night','meadow':'meadow_day','kailash':'kailash','heaven':'heaven','battle':'battle_fire','forest':'forest_dusk','village':'village_dusk','palace':'palace_night','temple':'temple_dawn','hills':'hills_night','sea':'sea_night','cosmos':'cosmos'}
def C(who,x=640,s=.9,pose='stand',emo='calm',flip=1,face=.44,y=690,**kw):
    d=dict(who=who,x=x,y=y,s=s,_face=face,flip=flip,pose=pose,emo=emo,look=700);d.update(kw);return d
def F(k,x,y,w,m,a=.8,b=False,word=None,**kw):return dict(k=k,x=x,y=y,w=w,m=m,a=a,b=b,word=word,kw=kw)
def N(word,text,x=640,y=150,size=34):return dict(name=True,word=word,text=text,x=x,y=y,size=size)
RAYS=lambda m='soft golden light falling on the scene',a=.7:F('divine_rays',640,330,520,m,a,True)
MIST=lambda a=.5:F('mist_wisps',640,560,640,'low mist along the ground',a,True)
LIGHTN=lambda a=.85:F('lightning_forks',640,260,560,'lightning cracking the sky',a,True)
SMOKE=lambda a=.6:F('smoke_plume',640,580,420,'smoke rising from the ground',a)
RED=lambda a=.6:F('red_energy_pulse',640,420,420,'a red glow of danger',a,True)
EMB=lambda x,a=.8:F('ember_fire',x,672,70,'a small fire burning on the ground',a)
CAMP={ # name -> (move, from, to, shot size, motivation, shake, tilt)
 'reveal':('pull_out',(1.2,0,6),(1.02,0,0),'wide','reveal: pull back from a close start to show the whole place',0,(0,0)),
 'pull':('pull_out',(1.1,0,0),(1.0,0,0),'wide','a gentle pull back',0,(0,0)),
 'push':('push_in',(1.0,0,0),(1.16,0,-6),'close','tension builds: a slow push toward the face',0,(0,.025)),
 'shake':('handheld',(1.04,0,0),(1.12,0,-4),'medium','impact: handheld shake and a quick push as it happens',2,(0,.04)),
 'tilt':('tilt_up',(1.05,0,12),(1.05,0,0),'medium','a slow tilt up to the figure and the sky',0,(0,0)),
 'dl':('dolly_left',(1.0,10,0),(1.05,-10,0),'medium','a slow sideways drift',0,(0,0)),
 'dr':('dolly_right',(1.0,-10,0),(1.05,10,0),'medium','a slow sideways drift',0,(0,0)),
 'end':('pull_out',(1.14,0,0),(1.0,0,0),'wide','closing: slowly pull back as the story ends',0,(0,0))}
def S(s,o=0,kind='kailash',pal='indigo',chars=(),fx=(),cam='dl',mean='',emo=None,theme='hills',vert=None,sp=None):return dict(s=s,o=o,kind=kind,pal=pal,chars=list(chars),fx=list(fx),cam=cam,mean=mean,emo=emo,theme=theme,vert=vert,sp=sp)
DIRECT={'kailash_puja','demon_hall','battlefield','tulsi_court','vaikuntha','indra_sky','deep_forest','banyan_night','ashram_home','milk_shore','meadow','shrine_hall','city_gate','ujjain_night','prison','kashi_ghat','dance_hall','lake_night','sky_cities','sea_boat','drought'}
STORY={}
# ---------------------------------------------------------------- reel 29: why no conch in Shiva puja (Shankhachuda)
STORY['reel29']=[
 S(0,0,'kailash','indigo',[C('shiva',640,.95,'sitpray','calm')],[RAYS('divine light on Shiva at his puja'),F('conch',840,640,150,'a white conch lying beside the puja, not used',.95,False,glow=.4)],'reveal','Shiva sits in worship and a conch lies unused beside him'),
 S(1,0,'battle','ember',[C('shankhachuda',640,1.0,'stand','pride',face=.42)],[SMOKE(.7),RED(.7)],'push','a dark shape of a demon looms up behind smoke and red light',theme='battle'),
 S(2,0,'palace','ember',[C('shankhachuda',640,1.0,'stand','pride',face=.4)],[N('शंखचूड़','शंखचूड़'),RED(.5)],'push','the demon Shankhachuda is named on screen',theme='palace'),
 S(3,0,'hills','ember',[C('shankhachuda',640,1.0,'raise','rage',face=.4)],[F('boulder',470,640,160,'a boulder he is about to lift, showing his strength',.9),F('ember_fire',820,672,80,'fire glowing at his feet',.8),SMOKE(.5)],'shake','Shankhachuda lifts a boulder to show his huge strength',emo='rage'),
 S(4,0,'palace','ember',[C('shankhachuda',640,1.0,'stand','pride',face=.4)],[F('kavach',640,470,190,'a golden armour (kavach) glowing on his chest',.95,False,glow=.9)],'push','a glowing golden armour sits on the demon chest',theme='palace'),
 S(4,5,'battle','ember',[C('shankhachuda',640,1.0,'stand','coldsmile',face=.4)],[F('kavach',640,470,190,'the golden armour glowing on his chest',.95,False,glow=.9),F('vajra_thrown',640,420,260,'a weapon bouncing off the armour in sparks',.9),F('ember_fire',640,520,70,'sparks flying where the weapon hits',.9)],'shake','every weapon bounces off the golden armour',theme='battle',emo='coldsmile'),
 S(5,0,'village','brown',[C('tulsi',640,.95,'namaste','devotion',face=.44)],[N('तुलसी','तुलसी'),RAYS('warm light on a pure woman at her prayer',.7),F('flower_petals',640,380,500,'petals falling around her prayer',.8)],'tilt','his wife Tulsi stands in calm prayer in warm light',theme='village'),
 S(6,0,'palace','gold',[C('shankhachuda',560,.8,'stand','pride',face=.5),C('tulsi',770,.8,'namaste','devotion',face=.5,flip=-1)],[F('kavach',560,520,130,'the armour glowing beside her prayer',.9,False,glow=.8),RAYS('a protective golden light over the couple',.6)],'dl','the armour and Tulsi pure prayer together protect him',theme='palace'),
 S(6,10,'battle','ember',[C('shankhachuda',640,1.0,'raise','pride',face=.4)],[F('kavach',640,480,170,'armour glowing on the chest',.9,False,glow=.9),F('halo_ring',640,330,380,'a ring of power behind his head',.7,True),RED(.5)],'push','no one can defeat him while both protections last',theme='battle',emo='pride'),
 S(7,0,'battle','dark_ember' if False else 'ember',[C('deva_thin',520,.8,'flee','fear',face=.5),C('deva_thin2',770,.8,'flee','fear',face=.5,flip=-1)],[SMOKE(.7),RED(.6),F('demon_crowd',640,470,700,'dark demon shapes crowding in on the scared gods',.8,True)],'shake','the frightened gods run from the demon army',theme='battle',emo='fear'),
 S(8,0,'kailash','indigo',[C('shiva',640,.9,'stand','calm',face=.42),C('deva_thin',480,.55,'kneel','fear',face=.62),C('deva_thin2',810,.55,'kneel','fear',face=.62,flip=-1)],[RAYS('divine light as the gods reach Shiva',.7)],'reveal','the gods kneel before Shiva at Kailash',emo='calm'),
 S(9,0,'battle','ember',[C('shiva',560,.85,'lunge','anger',face=.46),C('shankhachuda',790,.85,'stand','pride',face=.46,flip=-1)],[F('trishul',560,420,110,'Shiva trident raised to strike',.95),LIGHTN(.8),SMOKE(.4)],'shake','Shiva fights Shankhachuda with his trident',theme='battle',emo='anger'),
 S(9,6,'battle','ember',[C('shankhachuda',640,1.0,'stand','coldsmile',face=.4)],[F('kavach',640,480,170,'the armour glowing and unbroken',.9,False,glow=1.0),F('trishul',860,330,90,'the trident bouncing away from the armour',.85),F('ember_fire',640,520,80,'sparks where the trident hit',.9)],'push','the trident cannot hurt him: he does not die',theme='battle',emo='coldsmile'),
 S(10,0,'heaven','gold',[C('vishnu',640,.95,'stand','calm',face=.42)],[F('light_beam',640,300,420,'a beam of light as Vishnu changes form',.7,True),F('magic_circle',640,560,380,'a magic circle as the god changes form',.7,True)],'push','Vishnu changes into the form of a poor brahmin',emo='calm'),
 S(10,8,'palace','ember',[C('rishi3',500,.85,'plead','calm',face=.46),C('shankhachuda',790,.85,'open','pride',face=.46,flip=-1)],[F('kavach',790,520,120,'the armour being handed over as a gift',.9,False,glow=.8)],'dl','the brahmin asks Shankhachuda for his armour and he gives it',theme='palace'),
 S(11,0,'village','gold',[C('shankhachuda',520,.85,'sneak','scheme',face=.46),C('tulsi',770,.85,'stand','joy',face=.46,flip=-1)],[F('divine_rays',520,330,420,'a faint blue-gold light hiding the false husband',.5,True),F('flower_petals',770,380,400,'petals as Tulsi greets her returning husband',.7)],'dr','Vishnu in Shankhachuda form walks to the happy Tulsi',theme='village'),
 S(12,0,'battle','ember',[C('shiva',500,.85,'throw','anger',face=.46),C('shankhachuda',800,.85,'fall','pain',face=.46,flip=-1)],[F('trishul',640,420,110,'Shiva trident flying at the demon',.95),F('kavach',800,470,150,'the golden armour fading away from the demon',.4,False,glow=.2),LIGHTN(.9),F('ember_fire',800,672,80,'a flash where the trident strikes',.9)],'shake','Shiva throws his trident and kills Shankhachuda',theme='battle',emo='anger'),
 S(13,0,'battle','ember',[],[F('ash_pile',640,640,360,'ashes and bones of the fallen demon',.9),F('conch',640,430,220,'a white conch rising out of the ashes',.95,False,glow=.9),RAYS('a pale light lifting the conch',.6),SMOKE(.4)],'tilt','a conch rises from the demon bones',theme='battle'),
 S(14,0,'kailash','indigo',[C('shiva',640,.95,'sitpray','calm',face=.44)],[RAYS('the same calm light as the opening puja',.7),F('conch',840,640,150,'the white conch lying aside, not used in the puja',.95,False,glow=.3)],'dr','back at the puja: Shiva sits calm and the conch stays aside'),
 S(14,13,'battle','indigo',[],[F('conch',640,430,230,'the conch glowing with a dark shape of the demon behind it',.95,False,glow=.6),F('smoke_dark',640,330,1500,'dark smoke in the shape of the demon behind the conch',.8,True),RAYS('a cold light on the conch',.5)],'end','the conch with the shadow of Shankhachuda behind it, the last image',theme='battle')]
# ---------------------------------------------------------------- reel 30: why Shiva wears an elephant skin (Gajasura)
STORY['reel30']=[
 S(0,0,'kailash','indigo',[C('shiva',640,.95,'stand','calm',face=.44)],[F('elephant_hide',640,470,430,'a grey elephant hide draped across the shoulders of Shiva',.95,True),RAYS('a calm light on Shiva',.6)],'reveal','Shiva stands wearing an elephant hide'),
 S(1,0,'forest','ember',[C('gajasura',640,1.0,'stand','pride',face=.4)],[N('गजासुर','गजासुर'),SMOKE(.6),RED(.6)],'push','the elephant-headed demon Gajasura is named on screen',theme='forest'),
 S(2,0,'forest','teal',[C('gajasura',640,1.0,'lunge','rage',face=.42)],[SMOKE(.6),F('boulder',480,650,170,'a rock smashed by his heavy foot',.9),F('ember_fire',830,672,80,'dust and fire where he stomps',.8)],'shake','Gajasura stomps through the forest, huge and strong',theme='forest',emo='rage'),
 S(3,0,'forest','teal',[C('rishi2',520,.8,'plead','fear',face=.5),C('deva_thin',770,.8,'flee','fear',face=.5,flip=-1)],[F('demon_crowd',640,470,700,'the shadow of the demon looming over the sages and gods',.7,True),MIST(.5)],'push','sages and gods are tormented by the demon',theme='forest',emo='fear'),
 S(4,0,'kailash','indigo',[C('shiva',640,.9,'stand','calm',face=.42),C('rishi2',490,.55,'kneel','fear',face=.62),C('deva_thin',800,.55,'kneel','fear',face=.62,flip=-1)],[RAYS('divine light as they reach Shiva',.7)],'reveal','sages and gods come to Shiva for shelter'),
 S(5,0,'battle','ember',[C('shiva',540,.85,'lunge','anger',face=.46),C('gajasura',810,.85,'lunge','rage',face=.46,flip=-1)],[F('trishul',540,420,110,'Shiva raises his trident to fight the demon',.95),LIGHTN(.8),SMOKE(.4)],'shake','Shiva fights the elephant demon with his trident',theme='battle',emo='anger'),
 S(6,0,'battle','ember',[C('gajasura',640,1.0,'fall','pain',face=.46)],[SMOKE(.7),F('ember_fire',640,672,90,'dust and sparks as he crashes down',.8),F('blood_splash',640,520,200,'a dark wound as the demon falls',.7)],'shake','Gajasura is hurt and falls to the ground',theme='battle',emo='pain'),
 S(7,0,'kailash','gold',[C('gajasura',640,1.0,'namaste','devotion',face=.42)],[RAYS('a soft light as he prays at the end',.7),F('flower_petals',640,380,500,'petals falling as he prays',.7)],'push','the fallen demon folds his hands in prayer to Shiva',emo='devotion'),
 S(8,0,'kailash','gold',[C('shiva',640,.95,'stand','joy',face=.44)],[RAYS('a warm golden light as Shiva smiles',.8)],'tilt','Shiva smiles, pleased with the fallen demon prayer',emo='joy'),
 S(9,0,'kailash','gold',[C('shiva',640,.95,'open','calm',face=.44)],[F('halo_ring',640,330,400,'a ring of light as Shiva offers a boon',.8,True),RAYS('light as the boon is offered',.8)],'push','Shiva raises his palm and offers a wish',emo='calm'),
 S(10,0,'kailash','gold',[C('gajasura',640,1.0,'plead','devotion',face=.42)],[RAYS('a soft light on the begging demon',.7)],'push','Gajasura begs with folded hands',emo='devotion'),
 S(10,3,'kailash','indigo',[C('shiva',640,.95,'stand','calm',face=.44)],[F('elephant_hide',640,470,430,'the elephant hide glowing as a vision on Shiva',.95,True),RAYS('a glow around the hide',.7)],'dl','the vision: Shiva wearing the hide of Gajasura'),
 S(11,0,'kailash','gold',[C('shiva',640,.95,'namaste','calm',face=.44)],[F('elephant_hide',640,470,430,'the hide resting on his shoulders as the wish is granted',.95,True),RAYS('a golden light as the wish is granted',.8)],'push','Shiva accepts the wish with a calm nod',emo='calm'),
 S(12,0,'kailash','indigo',[C('shiva',640,.95,'stand','calm',face=.44)],[N('कृत्तिवासा','कृत्तिवासा'),F('elephant_hide',640,470,430,'the hide worn by Shiva as a cloak',.95,True),RAYS('a calm light on the name',.6)],'pull','the name Krittivasa appears while Shiva wears the hide'),
 S(12,7,'kailash','indigo',[C('shiva',640,1.0,'stand','calm',face=.42)],[F('elephant_hide',640,470,450,'the hide worn like a garment',.95,True)],'push','a close view of the hide worn like a garment'),
 S(13,0,'kailash','indigo',[C('shiva',640,.95,'stand','calm',face=.44)],[F('elephant_hide',640,470,430,'the hide on Shiva as at the beginning',.95,True),RAYS('the same calm light as the opening',.6)],'end','Shiva stands in the hide, the story returns to the opening'),
 S(14,0,'kailash','gold',[C('gajasura',640,.9,'namaste','devotion',face=.44)],[RAYS('a golden light with the demon fading into it',.8),F('mist_wisps',640,560,640,'the demon fading softly into the light',.6,True)],'end','the demon last wish ends in a soft golden light',emo='devotion')]
# ---------------------------------------------------------------- reel 31: Upamanyu and the ocean of milk
STORY['reel31']=[
 S(0,0,'heaven','gold',[C('upamanyu',640,1.1,'sitpray','devotion',face=.5)],[RAYS('divine light falling on a small praying boy',.8),F('halo_ring',640,260,420,'a halo of Shiva above the boy',.5,True)],'reveal','a small boy Upamanyu prays hard to Shiva',emo='devotion'),
 S(0,10,'sea','night',[C('upamanyu',640,.9,'stand','joy',face=.55)],[F('milk_sea',640,560,1100,'a whole ocean of milk spreading out in front of the boy',.95,False,rise=.8),RAYS('light over the milk ocean',.6)],'pull','the boy asks for a full ocean of milk',theme='sea',emo='joy'),
 S(1,0,'heaven','gold',[C('shiva',640,.95,'open','calm',face=.44)],[RAYS('golden light as Shiva grants the wish',.8),F('milk_sea',640,640,1100,'a wave of milk rising behind Shiva',.9,False,rise=.5),F('flower_petals',640,380,500,'petals drifting as the wish is given',.7)],'tilt','Shiva gives him the ocean of milk',emo='calm'),
 S(2,0,'village','brown',[C('rishi2',540,.8,'stand','calm',face=.5),C('upamanyu',770,.95,'stand','calm',face=.55,flip=-1)],[N('उपमन्यु','उपमन्यु'),MIST(.4)],'dl','the sage Vyaghrapada with his son Upamanyu',theme='village'),
 S(3,0,'village','brown',[C('upamanyu',560,1.0,'stand','sad',face=.5),C('prasuti',780,.85,'stand','sad',face=.5,flip=-1)],[F('wild_flowers',640,690,500,'bare dry ground around a poor home',.6),MIST(.4)],'pull','a poor home: the boy and his mother stand outside',theme='village',emo='sad'),
 S(4,0,'village','gold',[C('upamanyu',640,1.1,'stand','sad',face=.5)],[F('empty_bowl',640,590,150,'an empty clay bowl held by the boy',.95),MIST(.4)],'push','the boy has an empty bowl: there is no milk today',theme='village',emo='sad'),
 S(5,0,'village','brown',[C('prasuti',640,.95,'hold','sad',face=.45)],[F('empty_bowl',640,560,130,'the mother offers a plain cup of water instead of milk',.95)],'dl','his mother offers a plain cup of water in place of milk',theme='village',emo='sad'),
 S(5,9,'village','brown',[C('upamanyu',640,1.1,'plead','anger',face=.5,flip=-1)],[MIST(.4)],'push','the boy turns away and says no',theme='village',emo='anger'),
 S(6,0,'village','gold',[C('prasuti',640,.9,'point','calm',face=.44)],[RAYS('a hopeful light as the mother points upward',.7)],'tilt','the mother points to the sky and says: ask Shiva',theme='village',emo='calm'),
 S(7,0,'kailash','dawn',[C('upamanyu',640,1.0,'namaste','devotion',face=.55)],[RAYS('a gentle light from Kailash far above',.7),F('mandara_mountain',640,380,420,'a small Kailash peak glowing high in the sky',.6,True)],'tilt','the boy looks up with hope toward Shiva far above',emo='devotion'),
 S(8,0,'forest','teal',[C('upamanyu',640,1.1,'sitpray','devotion',face=.5)],[F('fire_ring',640,640,360,'a ring of small flames around his austerity',.8),MIST(.5)],'push','Upamanyu sits in deep tapasya at night under the trees',theme='forest',emo='devotion'),
 S(9,0,'heaven','day',[C('indra',640,.95,'raise','calm',face=.44)],[F('cloud_white_cluster',640,520,700,'white clouds as Indra comes down from the sky',.9),RAYS('bright light as Indra arrives',.8)],'tilt','Indra comes down from the clouds',emo='calm'),
 S(9,6,'forest','dawn',[C('indra',560,.85,'open','calm',face=.46),C('upamanyu',790,1.0,'sitpray','devotion',face=.55,flip=-1)],[F('halo_ring',560,330,300,'a hidden glow behind Indra head',.5,True),RAYS('a divine light as the boon is offered',.7)],'dl','Indra offers a boon to the praying boy',theme='forest'),
 S(10,0,'forest','dawn',[C('upamanyu',640,1.1,'namaste','devotion',face=.5)],[F('lingam',860,650,150,'the Shivling glowing near him, his only wish',.9,False,glow=.8),RAYS('light on his folded hands',.6)],'push','the boy says: I want only devotion to Shiva',theme='forest',emo='devotion'),
 S(11,0,'forest','dawn',[C('indra',560,.85,'point','anger',face=.46),C('upamanyu',790,1.0,'stand','shock',face=.55,flip=-1)],[MIST(.4)],'push','Indra speaks badly of Shiva and the boy is shocked',theme='forest',emo='shock'),
 S(12,0,'forest','ember',[C('upamanyu',640,1.1,'stand','rage',face=.5)],[RED(.7),F('ember_fire',640,520,90,'anger burning around the boy',.8)],'shake','the boy gets very angry',theme='forest',emo='rage'),
 S(13,0,'battle','ember',[C('upamanyu',640,1.1,'raise','rage',face=.5)],[F('astra',640,400,180,'a glowing weapon in his hand ready to strike',.9),RED(.6)],'shake','the boy is ready to fight with a glowing weapon',theme='battle',emo='rage'),
 S(14,0,'heaven','gold',[C('shiva',640,.95,'stand','calm',face=.44)],[RAYS('a blinding golden light as Shiva shows his true form',1.0),F('light_beam',640,300,460,'a beam of light as the false form falls away',.9,True),F('halo_ring',640,330,420,'a halo behind Shiva',.8,True)],'reveal','Shiva shows his real form',emo='calm'),
 S(15,0,'sea','night',[C('shiva',560,.8,'open','calm',face=.5),C('upamanyu',790,.95,'joy' if False else 'stand','joy',face=.55,flip=-1)],[F('milk_sea',640,560,1100,'a whole ocean of milk pouring out for the boy',.95,False,rise=.9),RAYS('golden light over the ocean of milk',.6)],'pull','Shiva gives the boy an ocean of milk',theme='sea',emo='joy'),
 S(15,6,'heaven','gold',[C('parvati',520,.8,'hug','love',face=.5),C('upamanyu',770,.95,'stand','joy',face=.55,flip=-1)],[RAYS('warm light as Parvati welcomes the boy',.8),F('flower_petals',640,380,500,'petals as Parvati becomes his mother',.8)],'dr','Parvati becomes the mother of Upamanyu',emo='love'),
 S(16,0,'village','brown',[C('upamanyu',640,1.1,'stand','sad',face=.5)],[F('empty_bowl',640,590,170,'the small empty bowl from before',.95),MIST(.4)],'push','the boy once had only one empty bowl',theme='village',emo='sad'),
 S(16,8,'sea','night',[C('upamanyu',640,.9,'raise','joy',face=.55),C('shiva',640,.7,'open','calm',face=.3)],[F('milk_sea',640,560,1200,'a wide ocean of milk with the happy boy',.95,False,rise=1.0),RAYS('a golden light over the ocean',.7)],'end','a wide ocean of milk with the happy boy: the closing image',theme='sea',emo='joy')]
# ---------------------------------------------------------------- reel 32: why Shiva stayed in Ujjain as Mahakal
STORY['reel32']=[
 S(0,0,'ujjain','night',[C('rudra',640,1.0,'stand','calm',face=.42)],[N('महाकाल','महाकाल'),RAYS('a golden glow rising from the temple',.7),F('mist_wisps',640,560,640,'mist around the Ujjain temples at night',.5,True)],'reveal','Mahakal stands over the Ujjain temple skyline at night',emo='calm'),
 S(1,0,'meadow','day',[C('shrikar',640,1.1,'stand','calm',face=.5),C('cow',480,.7,'stand','calm',face=.6,flip=1)],[F('wild_flowers',640,690,600,'flowers in a sunlit meadow',.8)],'dl','a small cowherd boy walks with his cow in the sun',theme='hills'),
 S(2,0,'palace','gold',[C('chandrasena',640,.95,'sitpray','devotion',face=.44)],[N('चंद्रसेन','चंद्रसेन'),F('lingam',860,650,170,'the Shivling in the palace temple',.9,False,glow=.6),EMB(.8),F('flower_petals',640,380,500,'petals falling around the king prayer',.7)],'tilt','King Chandrasena prays to Shiva in his temple',theme='palace',emo='devotion'),
 S(3,0,'meadow','dawn',[C('shrikar',640,1.1,'walk' if False else 'stand','calm',face=.5,walk=None)] if False else [C('shrikar',640,1.1,'stand','calm',face=.5)],[N('श्रीकर','श्रीकर'),F('wild_flowers',640,690,600,'flowers along the path',.7)],'dr','the cowherd boy Shrikar is named on screen',theme='hills'),
 S(3,7,'palace','gold',[C('chandrasena',470,1.0,'sitpray','devotion',face=.44),C('shrikar',820,.9,'sneak','calm',face=.5,flip=-1)],[F('lingam',640,650,160,'the king Shivling in the temple',.9,False,glow=.6),EMB(.8)],'dl','the boy quietly watches the king pray',theme='palace'),
 S(4,0,'meadow','dawn',[C('shrikar',640,1.1,'carry','calm',face=.5)],[F('boulder',860,650,170,'a plain stone he has just picked up',.95),F('wild_flowers',640,690,600,'flowers in the meadow',.6)],'push','the boy picks up a plain stone',theme='hills'),
 S(5,0,'meadow','gold',[C('shrikar',640,1.1,'sitpray','devotion',face=.55),C('cow',480,.7,'stand','calm',face=.6)],[F('boulder',860,650,170,'the plain stone he now worships as Shiva',.95),F('flower_petals',860,420,300,'petals he offers to the stone',.8),RAYS('a warm light on the boy at worship',.6)],'dl','he places the stone and worships it as Shiva',theme='hills',emo='devotion'),
 S(6,0,'meadow','gold',[C('shrikar',640,1.15,'sitpray','doubt',face=.52)],[F('om_symbol',640,300,260,'a faint Om fading because he knows no mantra',.5,True)],'push','he knows no mantra: only a quiet heart',theme='hills',emo='doubt'),
 S(7,0,'meadow','gold',[C('shrikar',640,1.15,'sitpray','devotion',face=.52)],[RAYS('golden light rising from his heart',.9),F('flower_petals',640,380,500,'petals of pure devotion',.8)],'pull','only devotion, rising as a golden glow',theme='hills',emo='devotion'),
 S(8,0,'meadow','gold',[C('shrikar',560,1.0,'sitpray','surprise',face=.5)],[F('lingam',830,640,190,'the stone turning into a glowing Shivling with jewels',.95,False,glow=1.0),F('gems',830,520,260,'jewels sparkling around the new Shivling',.9),RAYS('a golden glow as the stone changes',.9)],'dr','the stone turns into a shining jewelled Shivling',theme='hills',emo='surprise'),
 S(9,0,'battle','ember',[C('asura1',560,.85,'lunge','rage',face=.46),C('asura2',800,.85,'run','rage',face=.46,flip=-1)],[F('demon_crowd',640,470,700,'an enemy army rushing toward the city',.85,True),SMOKE(.6),EMB(460),EMB(830)],'shake','enemy kings attack the city of Ujjain',theme='battle',emo='rage'),
 S(10,0,'ujjain','indigo',[C('villager',520,.8,'namaste','fear',face=.5),C('villager_w',770,.8,'plead','fear',face=.5,flip=-1)],[F('light_beam',640,300,420,'a thin beam of light from the sky answering the call',.6,True),MIST(.5)],'tilt','the people of Ujjain call out to Shiva',theme='temple',emo='fear'),
 S(11,0,'ujjain','night',[C('rudra',640,1.0,'rise','anger',face=.42)],[LIGHTN(.95),F('thunder_edge',640,260,520,'a thin sharp bolt of lightning as Mahakal appears',.95,True),F('red_energy_pulse',640,420,440,'a red glow as Mahakal appears',.7,True)],'shake','Shiva appears as the fierce Mahakal with lightning',emo='anger'),
 S(11,7,'battle','ember',[C('rudra',640,1.0,'raise','anger',face=.42)],[F('trishul',860,330,110,'the trident raised against the attackers',.95),LIGHTN(.8),SMOKE(.5)],'shake','Mahakal stops the attack with his trident',theme='battle',emo='anger'),
 S(12,0,'ujjain','night',[C('rudra',640,1.0,'stand','calm',face=.42),C('villager',470,.5,'kneel','devotion',face=.66),C('villager_w',810,.5,'kneel','devotion',face=.66,flip=-1)],[RAYS('a calm golden light after the fight',.8),F('lingam',640,670,140,'the Shivling glowing in the temple',.9,False,glow=.8)],'pull','after the attack Mahakal stays: devotees bow',emo='calm'),
 S(13,0,'ujjain','night',[C('rudra',640,1.0,'stand','calm',face=.42)],[RAYS('the golden glow rising over the temple',.8),F('mist_wisps',640,560,640,'mist around the Ujjain temples at night',.5,True)],'reveal','the closing view: Mahakal over the Ujjain skyline, as at the start',emo='calm'),
 S(13,8,'ujjain','gold',[C('shrikar',640,.9,'sitpray','devotion',face=.55)],[F('lingam',860,650,190,'the glowing Shivling the boy worships',.95,False,glow=1.0),RAYS('a golden light over the boy and the Shivling',.9),F('smoke_dark',640,330,1500,'a huge dark shape of Mahakal standing behind the boy',.5,True)],'end','the boy prays before the glowing Shivling with Mahakal behind him',theme='temple',emo='devotion')]
SETS={ # story place -> hand-made set_piece location (engine/paper_fx.js set_piece); OVR = per-shot overrides (index in STORY list)
 'reel29':{'kailash':'kailash_puja','battle':'battlefield','palace':'demon_hall','hills':'battlefield','village':'tulsi_court','heaven':'vaikuntha'},
 'reel30':{'kailash':'kailash_puja','forest':'deep_forest','battle':'battlefield'},
 'reel31':{'village':'ashram_home','forest':'banyan_night','sea':'milk_shore','kailash':'ashram_home','battle':'banyan_night','heaven':'banyan_night'},
 'reel32':{'ujjain':'ujjain_night','meadow':'meadow','palace':'shrine_hall','battle':'city_gate'}}
OVR={'reel29':{7:'tulsi_court'},'reel30':{7:'battlefield',8:'battlefield',9:'battlefield',10:'battlefield',16:'battlefield'},
 'reel31':{2:'milk_shore',11:'indra_sky',19:'milk_shore'},'reel32':{12:'city_gate'}}
DROP={'smoke_plume','smoke_dark','mist_wisps','red_energy_pulse','ember_fire','flower_petals','wild_flowers','demon_crowd','trishul','kavach','vajra_thrown',
 'blood_splash','magic_circle','fire_ring','milk_sea','cloud_white_cluster','mandara_mountain','empty_bowl','boulder'}
BOLT={'lightning_forks','thunder_edge'}
HELD={'upamanyu':'bowl'}   # shots where the boy holds the empty bowl get prop:'bowl' (set per shot below via 'bowl' in the fx list)
def build(reel):
    G=Gen(reel);sents=SCRIPTS[reel];base=[];c=0
    for s_ in sents:base.append(c);c+=len(s_.split())
    ci=0
    # split any shot longer than 6.2 s into two (same frame, a second camera move from the middle word on)
    tot=len(G.T);seq=[];L=STORY[reel]
    for j,sb in enumerate(L):
        a=base[sb['s']]+sb['o'];b=(base[L[j+1]['s']]+L[j+1]['o']) if j+1<len(L) else tot
        ta=G.T[a][1];tb=G.T[b][1] if b<tot else G.T[-1][1]+1.0
        seq.append(sb)
        if tb-ta>6.2:
            n=int((tb-ta)//5.0)
            for q in range(1,n+1):
                tm=ta+(tb-ta)*q/(n+1);k=min(range(a+1,b),key=lambda i:abs(G.T[i][1]-tm)) if b-a>1 else None
                if k is None:continue
                s2=k-base[sb['s']]
                if s2<0 or sb['s']+1<len(base) and k>=base[sb['s']+1]:
                    si=max(i for i in range(len(base)) if base[i]<=k);d=dict(sb,s=si,o=k-base[si])
                else:d=dict(sb,o=s2)
                d['fx']=[f for f in sb['fx'] if not f.get('name')]
                d['cam']={'dl':'push','dr':'push','push':'pull','pull':'dl','tilt':'push','reveal':'push','shake':'push','end':'end'}[sb['cam']] if sb['cam']!='end' else 'end'
                seq.append(d)
        if sb['cam']=='end' and seq[-1] is not sb:
            ii=next(i for i,x in enumerate(seq) if x is sb);seq[ii]=dict(sb,cam='pull')
    for sb in seq:
        i0=base[sb['s']]+sb['o'];w,t=G.T[i0];first=re.sub(r'[,.?!"।:]','',w).strip('“”')
        ch=[dict(c_) for c_ in sb['chars']];who=[c_['who'] for c_ in ch];emo=sb['emo'] or (ch[0]['emo'] if ch else 'calm')
        pal=sb['pal']
        move,ca,cb,shs,mot,shk,rr=CAMP[sb['cam']]
        idx=next((i for i,x in enumerate(STORY[reel]) if x is sb),-1);setk=sb['kind'] if sb['kind'] in DIRECT else (OVR.get(reel,{}).get(idx) or SETS[reel][sb['kind']])
        ks=[f.get('k') for f in sb['fx']];bolt=any(k in BOLT for k in ks)
        if any(k in('empty_bowl',) for k in ks):
            for c_ in ch:
                if c_['who']=='upamanyu':c_['prop']='bowl'
        fx0=ch[0]['x']-640 if ch else 0
        sp=dict(kind=setk);sp.update(sb.get('sp') or {})
        if bolt:sp.update(bolt=1,boltX=[fx0-150,fx0+170])
        fxs=[pfx('set_piece',first,640,360,1280,'a hand-made paper-cut set of the place where this happens, sharp, nothing in front of the actors',alpha=1,behind=True,**sp)]
        cx=[c_['x'] for c_ in ch]
        for f in sb['fx']:
            if f.get('name'):
                ww=[x for x in sb_words(G,i0,sb) if re.sub(r'[,.?!"।:“”]','',x)==f['word']] or [first]
                fxs.append(name(ww[0],f['text'],f['x'],f['y'],f['size']));continue
            if (f['k'] in DROP and not (f['k']=='boulder' and reel=='reel32')) or f['k'] in BOLT:continue
            kw=dict(f['kw']);x=f['x'];a=f['a'];beh=True
            if f['k'] in('conch','lingam','ash_pile','gems','boulder'):
                if cx and abs(x-cx[0])>175:x=cx[0]+(165 if x>cx[0] else -165)   # keep it inside the 9:16 window, beside the focus figure
                if not cx or min(abs(x-c)for c in cx)>120:beh=False   # a story object on the ground beside the actors, never over them
            if f['k']=='divine_rays':a=min(a,.45)
            fxs.append(pfx(f['k'],f['word'] or first,x,f['y'],f['w'],f['m'],alpha=a,behind=beh,**kw))
        theme=sb['theme']
        sh={"id":"x","beat":1,"start":{"t":t,"word":first}};G.S.append(sh)
        mean=sb['mean'] if len(sb['mean'])>=20 else sb['mean']+' (the story moment on screen)'
        sh.update(meaning=mean[:110],why=('The frame shows: '+sb['mean']+'.')[:160],camera=cam(move,ca,cb,shs,'normal',shk,mot,rr),focus={"subject":who[0] if who else "scene","depth":"deep"},
          vertical=sb['vert'] or ({"focus":who[0]} if who else {}),layers=[dict(d='far',contents='the sky and distant scenery are part of the hand-made set piece',items=[],from_background=True,blur=0,hazeBand=False),dict(d='mid',contents='the buildings, trees and walls of the place are part of the set piece behind the actors',items=[],from_background=True,blur=0)],background=dict(AB.background(pal),sx=640,fore=False),mood={"emotion":emo,"grade":AB.GRD},characters=ch,effects=fxs,transition_in="cut")
    G.finish()
    bp=f'/home/user/mahagatha-studio/reels/{reel}/briefs.json';bj=json.load(open(bp));bj['flow']=True;json.dump(bj,open(bp,'w'),ensure_ascii=False,indent=1)
def sb_words(G,i0,sb):
    # words of the shot's sentence (for name-card word lookup)
    return [w for w,_ in G.T[i0:i0+14]]
try:
    from hindi_story_b2 import STORY2;STORY.update(STORY2)
except ImportError:pass
if __name__=='__main__':build(sys.argv[1])
