/*
 * Setu core: the rule-based structurer and the confirmation gate, without the DOM.
 *
 * STATUS: extracted from demo/index.html on 20 December 2026. The parser body below
 * is copied verbatim from the working core that runs in the demo, so this file and
 * the demo cannot disagree about a rule. What is added is the module export and the
 * two gate helpers at the end, so the rules can be tested outside a browser.
 *
 * The demo remains the runnable artefact: open demo/index.html. This file exists so
 * the rules have a name, a schema (schema/report_schema.json) and a test suite
 * (tests/setu-core.test.js).
 *
 * What it is not: not a language model, not a medical device, and not a client for
 * any service. Pattern matching on the device, deterministic, no network.
 */

//__PARSER_START__
const DEV_DIGITS={'\u0966':'0','\u0967':'1','\u0968':'2','\u0969':'3','\u096A':'4','\u096B':'5','\u096C':'6','\u096D':'7','\u096E':'8','\u096F':'9'};
function normDigits(s){return s.replace(/[\u0966-\u096F]/g,d=>DEV_DIGITS[d]);}
const NUMWORDS={ek:1,do:2,teen:3,tin:3,char:4,chaar:4,paanch:5,panch:5,chhe:6,chhah:6,saat:7,aath:8,nau:9,das:10,gyarah:11,barah:12,terah:13,chaudah:14,pandrah:15,
one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,
'\u090F\u0915':1,'\u0926\u094B':2,'\u0924\u0940\u0928':3,'\u091A\u093E\u0930':4,'\u092A\u093E\u0901\u091A':5,'\u092A\u093E\u0902\u091A':5,'\u091B\u0939':6,'\u0938\u093E\u0924':7,'\u0906\u0920':8,'\u0928\u094C':9,'\u0926\u0938':10};
function word2num(w){if(!w)return null;w=w.toLowerCase();if(/^\d+$/.test(w))return +w;return NUMWORDS[w]||null;}
// Hindi word-numbers 16-100 (ages); extends word2num for age + duration phrases
Object.assign(NUMWORDS,{solah:16,satrah:17,atharah:18,unnis:19,bees:20,ikkis:21,bais:22,teis:23,chaubis:24,pachchis:25,pachis:25,chhabbis:26,sattais:27,sattaais:27,atthais:28,atthaais:28,untis:29,tees:30,ikttis:31,iktis:31,battis:32,tentis:33,taintis:33,chauntis:34,painttis:35,paintis:35,chhattis:36,chattis:36,saintis:37,artis:38,adtis:38,untalis:39,untaalis:39,chalis:40,chaalis:40,iktalis:41,bayalis:42,bayaalis:42,tentalis:43,taintalis:43,chauwalis:44,chawalis:44,paintalis:45,chhiyalis:46,saintalis:47,artalis:48,unchas:49,pachas:50,pachaas:50,ikyavan:51,ikyaavan:51,bavan:52,baavan:52,tirpan:53,chauvan:54,pachpan:55,chhappan:56,chappan:56,sattavan:57,sattaavan:57,athavan:58,athaavan:58,atthaavan:58,unsath:59,saath:60,iksath:61,iksaath:61,basath:62,basaath:62,tirsath:63,chaunsath:64,chausaath:64,painsath:65,chhiyasath:66,chhiyaasath:66,sarsath:67,sadsath:67,arsath:68,adsath:68,unhattar:69,sattar:70,ikhattar:71,bahattar:72,tihattar:73,chauhattar:74,pachhattar:75,chhihattar:76,sathattar:77,athattar:78,unyasi:79,unyaasi:79,assi:80,ikyasi:81,ikyaasi:81,bayasi:82,tirasi:83,tiraasi:83,chaurasi:84,chauraasi:84,pachasi:85,pachaasi:85,chhiyasi:86,chhiyaasi:86,sattasi:87,sattaasi:87,athasi:88,athaasi:88,navasi:89,nabbe:90,ikyanve:91,ikyaanve:91,banve:92,baanve:92,tiranve:93,chauranve:94,pachanve:95,chhiyanve:96,sattanve:97,atthanve:98,ninyanve:99,ninyaanve:99,sau:100,
sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90});
Object.assign(NUMWORDS,{'सोलह':16,'सत्रह':17,'सतरह':17,'अठारह':18,'उन्नीस':19,'बीस':20,'इक्कीस':21,'बाईस':22,'तेईस':23,'चौबीस':24,'पच्चीस':25,'छब्बीस':26,'सत्ताईस':27,'अट्ठाईस':28,'उनतीस':29,'उन्तीस':29,'तीस':30,'इकतीस':31,'बत्तीस':32,'तैंतीस':33,'चौंतीस':34,'पैंतीस':35,'छत्तीस':36,'सैंतीस':37,'अड़तीस':38,'उनतालीस':39,'उन्तालीस':39,'चालीस':40,'इकतालीस':41,'बयालीस':42,'तैंतालीस':43,'चवालीस':44,'चौवालीस':44,'पैंतालीस':45,'छियालीस':46,'सैंतालीस':47,'अड़तालीस':48,'उनचास':49,'उन्चास':49,'पचास':50,'इक्यावन':51,'बावन':52,'तिरपन':53,'चौवन':54,'पचपन':55,'छप्पन':56,'सत्तावन':57,'अठावन':58,'अठ्ठावन':58,'उनसठ':59,'उन्सठ':59,'साठ':60,'इकसठ':61,'बासठ':62,'तिरसठ':63,'चौंसठ':64,'पैंसठ':65,'छियासठ':66,'सड़सठ':67,'अड़सठ':68,'उनहत्तर':69,'सत्तर':70,'इकहत्तर':71,'बहत्तर':72,'तिहत्तर':73,'चौहत्तर':74,'पचहत्तर':75,'छिहत्तर':76,'सतहत्तर':77,'अठहत्तर':78,'उन्यासी':79,'अस्सी':80,'इक्यासी':81,'बयासी':82,'तिरासी':83,'चौरासी':84,'पचासी':85,'छियासी':86,'सत्तासी':87,'अठासी':88,'नवासी':89,'नब्बे':90,'इक्यानवे':91,'बानवे':92,'तिरानवे':93,'चौरानवे':94,'पचानवे':95,'छियानवे':96,'सत्तानवे':97,'अट्ठानवे':98,'निन्यानवे':99,'सौ':100});
const AGE_WORD_ALT=Object.keys(NUMWORDS).filter(k=>NUMWORDS[k]>=16).sort((a,b)=>b.length-a.length).join('|');
const NAME_STOP=new Set(['main','aaj','unko','uske','phir','tab','wo','woh','mai']);
function titleCase(s){return s.replace(/\b[a-z]/g,c=>c.toUpperCase());}
const NEG=/(\bnahi\b|\bnahin\b|\bnhi\b|\bna\b)|\u0928\u0939\u0940\u0902/;
function segmentAround(t,idx,after){
  const before=t.slice(0,idx);
  const b=Math.max(before.lastIndexOf('. '),before.lastIndexOf('|'),before.lastIndexOf('\u0964'),before.lastIndexOf('!'),before.lastIndexOf('?'),before.lastIndexOf('\n'),before.lastIndexOf(', '));
  let seg=t.slice(b+1,idx+after);
  const kwOffset=idx-(b+1);
  const cut=seg.slice(kwOffset).search(/[.!?\u0964\n,]|\|/);
  if(cut>0) seg=seg.slice(0,kwOffset+cut);
  return seg;
}
function isNegated(t,idx,after){
  let seg=t.slice(idx,idx+(after===undefined?25:after));
  const cut=seg.slice(1).search(/[.!?\u0964\n,]|\|/);
  if(cut>=0) seg=seg.slice(0,cut+1);
  if(NEG.test(seg)) return true;
  const pb=t.slice(0,idx);
  const bb=Math.max(pb.lastIndexOf('.'),pb.lastIndexOf('|'),pb.lastIndexOf('।'),pb.lastIndexOf('!'),pb.lastIndexOf('?'),pb.lastIndexOf('\n'),pb.lastIndexOf(','));
  const bseg=pb.slice(bb+1).slice(-12);
  return NEG.test(bseg);
}
// A review value that is an instruction to the worker, not a report value. Shown under the field, never inside it.
function isFieldNote(v){return /^multiple (ages|people|readings|values|durations)/.test(v)||/unclear/.test(v)||/^referral mentioned/.test(v);}
function extractFields(raw){
  const t=' '+normDigits(String(raw).toLowerCase())+' ';
  const F={};
  const review=v=>({v:v,status:'review'});
  const filled=v=>({v:v,status:'filled'});
  // Beneficiary name (always user-confirmable; rules only propose)
  let m=t.match(/([a-z]+(?:\s+(?:bai|ben|devi|bhabi|kumari))?)\s+ke\s+(?:ghar|yahan|gahr)/);
  if(m&&!NAME_STOP.has(m[1].trim())) F.beneficiary=review(titleCase(m[1].trim()));
  if(!F.beneficiary){ m=t.match(/visited\s+([a-z]+(?:\s+(?:bai|ben|devi|bhabi|kumari))?)/); if(m&&!NAME_STOP.has(m[1].trim())) F.beneficiary=review(titleCase(m[1].trim())); }
  if(!F.beneficiary){ m=t.match(/([\u0900-\u097F]{2,}(?:\s+(?:\u092C\u093E\u0908|\u092C\u0947\u0928|\u0926\u0947\u0935\u0940))?)\s+\u0915\u0947\s+(?:\u0918\u0930|\u092F\u0939\u093E\u0901|\u092F\u0939\u093E\u0902)/); if(m) F.beneficiary=review(m[1].trim()); }
  {const nm=[...new Set([...t.matchAll(/([a-z]+(?:\s+(?:bai|ben|devi|bhabi|kumari))?)\s+ke\s+(?:ghar|yahan|gahr)/g)].map(x=>x[1].trim()).filter(x=>!NAME_STOP.has(x)))];
   const hnm=[...new Set([...t.matchAll(/([\u0900-\u097F]{2,}(?:\s+(?:\u092C\u093E\u0908|\u092C\u0947\u0928|\u0926\u0947\u0935\u0940))?)\s+\u0915\u0947\s+(?:\u0918\u0930|\u092F\u0939\u093E\u0901|\u092F\u0939\u093E\u0902)/g)].map(x=>x[1].trim()))];
   const nmAll=[...nm,...hnm];
   if(nmAll.length>1) F.beneficiary=review('multiple people mentioned: '+nmAll.map(titleCase).join(' and ')+' - type who this report is for');}
  if(!F.beneficiary) F.beneficiary=review('');
  // Age
  m=t.match(new RegExp('umar\\s*(\\d{1,3}|'+AGE_WORD_ALT+')'))||t.match(new RegExp('age\\s*(\\d{1,3}|'+AGE_WORD_ALT+')'))||t.match(new RegExp('(\\d{1,3}|'+AGE_WORD_ALT+')\\s*(?:saal|sal|years?|yrs?)\\b'))||t.match(new RegExp('उम्र\\s*(\\d{1,3}|'+AGE_WORD_ALT+')'))||t.match(new RegExp('(\\d{1,3}|'+AGE_WORD_ALT+')\\s*साल'));
  {const ag=[...new Set([...t.matchAll(/(?:umar|age|\u0909\u092E\u094D\u0930)\s*(\d{1,3})/g)].map(x=>x[1]))];
   if(ag.length>1){F.age=review('multiple ages mentioned: '+ag.join(' and ')+' - type the right one');m=null;var _ageMulti=true;}}
  if(typeof _ageMulti==='undefined'&&m){const an=word2num(m[1]);F.age=an?filled(String(an)):review('age unclear - enter manually')} else if(typeof _ageMulti==='undefined') F.age=review('');
  // Visit type: only filled on clear keywords; otherwise blank for the user to choose
  if(/garbhvati|garbh|pregnant|pregnancy|anc\b|\u0917\u0930\u094D\u092D\u0935\u0924\u0940|\u0917\u0930\u094D\u092D/.test(t)) F.visit_type=filled('Pregnancy (ANC)');
  else if(/bac+c?ha|bachcha|bacha|bachchi|shishu|newborn|navjat|baby|infant|\u092C\u091A\u094D\u091A\u093E|\u092C\u091A\u094D\u091A\u0940|\u0936\u093F\u0936\u0941|\u0928\u0935\u091C\u093E\u0924/.test(t)) F.visit_type=filled('Child / newborn');
  else F.visit_type=review('');
  // BP: collect every reading; conflicts are flagged, never picked
  const bps=[...t.matchAll(/(\d{2,3})\s*(?:\/|by|over|-)\s*(\d{2,3})/g)].map(x=>({s:+x[1],d:+x[2]})).filter(x=>x.s>=60&&x.s<=260&&x.d>=30&&x.d<=180&&x.s>x.d);
  const bpSet=[...new Set(bps.map(x=>x.s+'/'+x.d))];
  const bpk=t.search(/bp|blood pressure|\u092C\u0940\u092A\u0940|\u092C\u094D\u0932\u0921 \u092A\u094D\u0930\u0947\u0936\u0930/);
  if(bpSet.length>1) F.bp=review('multiple readings found: '+bpSet.join(' and ')+' - type the final one');
  else if(bpSet.length===1) F.bp=filled(bpSet[0]+' mmHg');
  else if(bpk>=0){
    if(isNegated(t,bpk,45)||/machine[^.]{0,25}(?:kharab|kaam\s*nahi)|not\s+measured/.test(segmentAround(t,bpk,70))) F.bp=filled('Not measured');
    else F.bp=review('value unclear - enter manually');
  } else F.bp=review('not stated');
  // Weight
  const wk=t.search(/wajan|vajan|weight|\u0935\u091C\u093C\u0928|\u0935\u091C\u0928/);
  if(wk>=0){
    if(isNegated(t,wk,45)) F.weight=filled('Not measured');
    else{
      const ws=[...new Set([...t.matchAll(/(\d{1,3}(?:\.\d+)?)\s*(?:kg|kilo|kilogram|\u0915\u093F\u0932\u094B)/g)].map(x=>x[1]))];
      if(ws.length>1) F.weight=review('multiple values found: '+ws.map(x=>x+' kg').join(' and ')+' - type the final one');
      else if(ws.length===1) F.weight=filled(ws[0]+' kg');
      else F.weight=review('value unclear - enter manually');
    }
  } else F.weight=review('not stated');
  // Fever
  const fk=t.search(/bukhar|fever|\u092C\u0941\u0916\u093E\u0930|\u0924\u0947\u091C\u093C \u092C\u0941\u0916\u093E\u0930/);
  if(fk>=0&&isNegated(t,fk,22)) F.fever=filled('Not reported (denied in note)');
  else if(fk>=0){
    const NW='(\\d+|ek|do|teen|tin|char|chaar|paanch|panch|chhe|chhah|saat|aath|nau|das|one|two|three|four|five|six|seven|eight|nine|ten|\u090F\u0915|\u0926\u094B|\u0924\u0940\u0928|\u091A\u093E\u0930|\u092A\u093E\u0901\u091A|\u092A\u093E\u0902\u091A|\u091B\u0939|\u0938\u093E\u0924|\u0906\u0920|\u0928\u094C|\u0926\u0938)';
    const found=[];
    for(const re of [new RegExp(NW+'\\s*(?:din|dinon|\\u0926\\u093F\\u0928)\\s*(?:se|\\u0938\\u0947)\\s*(?:bukhar|fever|\\u092C\\u0941\\u0916\\u093E\\u0930)','g'),
                     new RegExp('(?:bukhar|fever|\\u092C\\u0941\\u0916\\u093E\\u0930)[^.|।]{0,30}?'+NW+'\\s*(?:din|dinon|\\u0926\\u093F\\u0928)','g'),
                     /(?:fever|bukhar)\s*(?:for|since)\s*(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s*days?/g]){
      for(const mm of t.matchAll(re)){const n=word2num(mm[1]);if(n)found.push(n);}
    }
    const ds=[...new Set(found)];
    if(ds.length>1) F.fever=review('multiple durations mentioned: '+ds.join(' and ')+' days - type the final one');
    else if(ds.length===1) F.fever=filled(ds[0]+' day'+(ds[0]>1?'s':''));
    else F.fever=review('fever stated, duration unclear - enter manually');
  } else F.fever=review('');
  // Danger signs: a sign counts only if at least one mention is not negated
  const SIGNS=[['breathlessness',/saans|breathless|breathing|\u0938\u093E\u0901\u0938|\u0938\u093E\u0902\u0938/g],
    ['dizziness',/chakkar|dizzy|dizziness|\u091A\u0915\u094D\u0915\u0930/g],
    ['bleeding mention',/khoon|bleeding|\u0916\u0942\u0928|\u0916\u093C\u0942\u0928/g],
    ['pain',/dard|pain|\u0926\u0930\u094D\u0926/g],
    ['swelling',/sujan|swelling|soojan|\u0938\u0942\u091C\u0928/g],
    ['vomiting',/ulti|vomit|\u0909\u0932\u094D\u091F\u0940/g],
    ['loss of consciousness',/behosh|unconscious|\u092C\u0947\u0939\u094B\u0936/g]];
  const ds2=[],denied=[];
  for(const [label,re] of SIGNS){let pos=false,neg=false;for(const mm of t.matchAll(re)){if(!isNegated(t,mm.index,30))pos=true;else neg=true}if(pos)ds2.push(label);else if(neg)denied.push(label)}
  if(ds2.length) F.danger=filled(ds2.join(', '));
  else if(denied.length) F.danger=filled('None reported (denied: '+denied.join(', ')+')');
  else F.danger=review('');
  // Referral: negated mention does not count; a later positive mention does
  const REF=/phc|\u092A\u0940\u090F\u091A\u0938\u0940|aspatal|hospital|\u0905\u0938\u094D\u092A\u0924\u093E\u0932|referral|refer|\u0930\u0947\u092B\u0930/g;
  const conc=new Set();let refMentioned=false,refDenied=false;
  for(const mm of t.matchAll(REF)){
    if(isNegated(t,mm.index,30)){refDenied=true;continue}
    const w=mm[0];
    if(/phc|\u092A\u0940/.test(w)) conc.add('PHC');
    else if(/aspatal|hospital|\u0905\u0938\u094D/.test(w)) conc.add('Hospital');
    else refMentioned=true;
  }
  if(conc.size>1) F.referral=review('referral mentioned, destinations differ - confirm');
  else if(conc.size===1) F.referral=filled([...conc][0]);
  else if(refMentioned) F.referral=review('referral mentioned, destination unclear - confirm');
  else if(refDenied) F.referral=filled('None (denied in note)');
  else F.referral=review('');
  // Advice
  const adv=[];
  if(/aaram|rest|\u0906\u0930\u093E\u092E/.test(t)) adv.push('rest advised');
  if(/ors|\u0913\u0906\u0930\u090F\u0938/.test(t)) adv.push('ORS given');
  if(/ifa|iron|\u0906\u0908\u090F\u092B\u090F|\u0906\u092F\u0930\u0928/.test(t)) adv.push('IFA/iron given');
  if(/paracetamol|dava|dawa|medicine|\u0926\u0935\u093E/.test(t)) adv.push('medicine mentioned - confirm details');
  F.advice=adv.length?filled(adv.join(', ')):review('');
  // Follow-up
  m=t.match(/agli\s+visit[^.|\u0964]{0,45}/)||t.match(/next\s+visit[^.|\u0964]{0,45}/)||t.match(/\u0905\u0917\u0932\u0940\s+(?:\u0935\u093F\u091C\u093C\u093F\u091F|\u0935\u093F\u091C\u093F\u091F)[^\u0964.]{0,45}/);
  if(m) F.followup=filled(m[0].trim());
  else F.followup=review('');
  return F;
}

/* ------------------------------------------------------------------ *
 * The gate. Rules fill and flag; the worker decides and confirms.     *
 * Nothing is saved without the confirmation, which is D12 in DECISIONS.md.
 * ------------------------------------------------------------------ */

const FIELD_KEYS = ['beneficiary', 'age', 'visit_type', 'bp', 'weight', 'fever', 'danger', 'referral', 'advice', 'followup'];

// How many fields the rules could not settle. Shown to the worker, never hidden.
function pendingCount(fields) {
  if (!fields) return 0;
  return FIELD_KEYS.filter(k => fields[k] && fields[k].status === 'review').length;
}

// Saving is locked until the worker has ticked that they checked every field.
function canSave(fields, acknowledged) {
  if (!fields || !acknowledged) return false;
  return FIELD_KEYS.every(k => fields[k] && typeof fields[k].v === 'string');
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { extractFields, isFieldNote, FIELD_KEYS, pendingCount, canSave };
}
