// All people, companies, numbers and links below are fictional. Nothing here is a real phishing link.
// best = 10 points, ok = 5 points, bad = 0 points.
window.SCENARIOS = [
{
  id:"voice", kind:"call", scam:true, app:"Phone", from:"Unknown number", sub:"+1 (555) 014-2290 · 11:47 PM",
  body:`<div class="callwave"></div><p class="transcript">“Grandma? It's me, Jamie… I'm so sorry. I hit a car and the police took my phone. Please don't tell Mom. My lawyer is going to call you about bail — <b>$4,800, it has to be today</b>.”</p><p class="note">The voice sounds exactly like your grandson. It is crying a little.</p>`,
  choices:[
    {t:"Hang up and call Jamie (or his parent) on the number you already have saved", s:"best"},
    {t:"Ask him a question only the real Jamie would know, then decide", s:"ok", why:"Better than paying, but AI voice scammers often research families on social media. Calling back on a saved number is safer."},
    {t:"Stay on the line and wait for the lawyer's call about the bail money", s:"bad"}
  ],
  tells:["A voice can be cloned from a few seconds of social-media video","Secrecy: “don't tell Mom”","Money needed <i>tonight</i>, through a stranger (“lawyer”)"],
  move:"Hang up. Call the person back on a number you already had. Families can agree on a <b>safe word</b> that a cloned voice won't know."
},
{
  id:"parcel", kind:"sms", scam:true, app:"Messages", from:"+44 7700 900461", sub:"Text message · 9:12 AM",
  body:`<div class="bubble in">ParcelPost: your package is on hold due to an unpaid customs fee of <b>$1.99</b>. Pay within 12 hours or it will be returned: <span class="fakelink">parcelpost-redelivery.help/pay</span></div>`,
  choices:[
    {t:"Ignore the link. Check the tracking number in the official app or website you normally use", s:"best"},
    {t:"Reply STOP so they stop texting you", s:"ok", why:"Not dangerous by itself, but replying confirms your number is active. Just delete and report it."},
    {t:"Pay the $1.99 — it's so small it can't hurt", s:"bad"}
  ],
  tells:["Real carriers don't text random numbers for tiny fees","The link isn't the company's real website (look at the end: <i>.help</i>)","A deadline to rush you"],
  move:"The $1.99 is bait: the real goal is your <b>card number</b>. Track packages only through the app or site you already use."
},
{
  id:"boss", kind:"video", scam:true, app:"Video call", from:"Maria Chen (CEO)", sub:"Video call · 4:55 PM",
  body:`<div class="videobox"><div class="face"></div><span class="rec">● LIVE</span></div><p class="transcript">“I'm about to board a flight and the client deal closes today. I need you to buy <b>eight $250 gift cards</b> and send me the codes. Keep this between us for now — I'll explain on Monday.”</p><p class="note">Her face moves a little stiffly, and the call drops whenever you ask her to turn her head.</p>`,
  choices:[
    {t:"End the call and confirm with Maria through the company chat or her known phone number", s:"best"},
    {t:"Buy one card first to test whether it's really her", s:"bad"},
    {t:"Ask her to send the request by email instead", s:"ok", why:"A step in the right direction, but the scammer can fake an email too. Use a channel <i>you</i> start, with contact details you already trust."}
  ],
  tells:["Gift cards are never a real business payment method","“Keep this between us”","Deepfake faces glitch when they turn or something passes in front of them"],
  move:"Video can be faked live. Any request for <b>money, codes or secrecy</b> gets verified on a second channel that you start."
},
{
  id:"bankapp", kind:"app", scam:false, app:"Northbank app", from:"Northbank", sub:"In-app notification · 2:03 PM",
  body:`<div class="appcard"><b>Did you make this purchase?</b><br>$62.40 at FreshMart, Springfield<br><br>Tap <b>Yes, it was me</b> or <b>No</b> right here in the app. We will never ask for your PIN or a code.</div><p class="note">This appears inside the bank app you installed yourself and logged into.</p>`,
  choices:[
    {t:"Answer in the app: it was you, so tap “Yes, it was me”", s:"best"},
    {t:"Ignore it — every bank message is a scam", s:"ok", why:"Caution is good, but this one is real: it's inside the official app, asks for nothing secret, and needs no link or call."},
    {t:"Call the number in a text message you got earlier to double-check", s:"bad", why:"Risky: numbers in random texts are exactly how fake “bank” calls start. If you want to double-check, use the number on your card or in the app."}
  ],
  tells:["No red flags: it's inside the app you installed","No link, no code, no PIN, no rush"],
  move:"Not everything is a scam. Real alerts let you answer <b>inside the official app</b>, and never ask for a PIN or a one-time code."
},
{
  id:"hi-mum", kind:"chat", scam:true, app:"WhatsApp", from:"+1 (555) 019-7731", sub:"New contact",
  body:`<div class="bubble in">Hi Mum 👋 this is my new number, my old phone fell in the sink 🙈 save this one</div><div class="bubble in">can you do me a huge favour? I need to pay a bill today but my new banking app isn't set up yet. Could you send <b>$1,200</b> to this account, I'll pay you back Friday ❤️</div>`,
  choices:[
    {t:"Call your child's old number, or ask a family member, before doing anything", s:"best"},
    {t:"Send half now and the rest after they explain", s:"bad"},
    {t:"Ask “what's the dog's name?” in the chat", s:"ok", why:"It may catch a lazy scammer, but pet names are often on social media. A voice call to the old number is stronger."}
  ],
  tells:["“New number” plus an urgent money request","Paying a bill into an account in someone else's name","Can't talk on the phone right now"],
  move:"Before saving a “new number”, <b>call the old one</b>. A real child can wait five minutes."
},
{
  id:"safe-account", kind:"call", scam:true, app:"Phone", from:"Northbank Fraud Team", sub:"Caller ID: Northbank · 10:30 AM",
  body:`<div class="callwave"></div><p class="transcript">“We've stopped suspicious logins on your account. To protect your savings, we'll move them to a <b>temporary safe account</b>. I'll text you a code now — please read it back to me to confirm it's you.”</p><p class="note">The caller ID really says “Northbank”. The caller knows your name and the last 4 digits of your card.</p>`,
  choices:[
    {t:"Hang up and call the number printed on the back of your bank card", s:"best"},
    {t:"Read the code back — they already know your card digits", s:"bad"},
    {t:"Refuse to move money, but read them the code so they can “secure” the account", s:"bad"}
  ],
  tells:["Caller ID can be faked (spoofed)","Banks never ask you to move money to a “safe account”","A code sent to you is for <i>you</i> only — it's the key to your account"],
  move:"Never read out a one-time code. Hang up and call the number <b>on your card</b>, from a different phone if you can."
},
{
  id:"giveaway", kind:"social", scam:true, app:"Social feed", from:"Max Sterling ✔ LIVE", sub:"Sponsored · 18K watching",
  body:`<div class="videobox wide"><div class="face"></div><span class="rec">● LIVE</span></div><p class="transcript">“To celebrate, I'm giving back. Send any amount of crypto to the address on screen and <b>I'll send double back</b> instantly. Only for the next 30 minutes!”</p><p class="note">Max Sterling is a (fictional) famous tech founder. The comments are full of people saying “Got mine, thank you!!”</p>`,
  choices:[
    {t:"Scroll past and report the video", s:"best"},
    {t:"Send a small amount to test it", s:"bad"},
    {t:"Check whether the account has a verification badge", s:"ok", why:"Badges can be bought and accounts get hacked. A “send me money and I'll double it” offer is a scam whoever posts it."}
  ],
  tells:["Nobody doubles your money","A famous face and voice are easy to deepfake","Fake comments create social proof"],
  move:"“Send X, get 2X back” is always a scam, even with a perfect celebrity deepfake. Report and move on."
},
{
  id:"dentist", kind:"sms", scam:false, app:"Messages", from:"Smile Dental", sub:"Text message · 8:00 AM",
  body:`<div class="bubble in">Smile Dental: reminder of your check-up with Dr. Patel tomorrow, Tue 10:30 AM. Reply C to confirm or call the office to reschedule. See you soon!</div><p class="note">You booked this appointment last month.</p>`,
  choices:[
    {t:"Reply C — you booked this", s:"best"},
    {t:"Block the number just in case", s:"ok", why:"Overly careful: it asks for no money, no link and no personal data, and it matches a booking you made."},
    {t:"Forward it to your family to ask if it's a scam", s:"ok", why:"Asking is never wrong, but this one is safe: it matches something you did and asks for nothing."}
  ],
  tells:["Matches something you actually arranged","No link, no payment, no personal data"],
  move:"A real message usually <b>matches something you did</b> and asks for nothing sensitive."
},
{
  id:"invest", kind:"chat", scam:true, app:"Telegram", from:"Sophie 🌸", sub:"Met in a hobby group · 3 weeks of chatting",
  body:`<div class="bubble in">good morning dear ☀️ my uncle's AI trading platform made me 31% this week 📈 I only tell close friends like you</div><div class="bubble in">start small, $300, you can withdraw anytime! here is the dashboard <span class="fakelink">quantumyield-ai.app</span></div><p class="note">Sophie has never agreed to a video call.</p>`,
  choices:[
    {t:"Don't invest, stop chatting, and report the account", s:"best"},
    {t:"Try $300 and withdraw a little to check it works", s:"bad"},
    {t:"Ask Sophie for a video call first", s:"ok", why:"Fair test, but scammers now use deepfake video too. The investment pitch alone is the red flag."}
  ],
  tells:["A friendly stranger who slowly brings up money (often called “pig butchering”)","Guaranteed big returns","Early small withdrawals are allowed to build trust before the big theft"],
  move:"Online friend + investment tip = stop. These scripts are often written or run with AI chatbots, so the chat can feel very real."
},
{
  id:"popup", kind:"web", scam:true, app:"Browser", from:"⚠ SECURITY ALERT", sub:"Full-screen pop-up · beeping",
  body:`<div class="popup"><b>YOUR COMPUTER IS INFECTED (5 viruses)</b><br>Do not close this window. Call Certified Support immediately:<br><span class="big">1-800-555-0199</span></div><p class="note">The page is beeping and won't let you close it.</p>`,
  choices:[
    {t:"Close the browser (force-quit or restart if needed) and don't call", s:"best"},
    {t:"Call the number — it says “certified”", s:"bad"},
    {t:"Click the “Scan now” button on the page", s:"bad"}
  ],
  tells:["Real security warnings never show a phone number","Scare tactics: beeping, countdowns, all caps","They want remote access to your computer"],
  move:"Close it. Restart if it's stuck. No real company wants you to <b>call a number from a pop-up</b>."
},
{
  id:"friend-code", kind:"chat", scam:true, app:"Messages", from:"Linda (book club)", sub:"Saved contact",
  body:`<div class="bubble in">Hey! I accidentally put your number for my verification. You'll get a 6-digit code in a sec, can you send it to me? So sorry 🙏</div><p class="note">Linda is a real friend, and this really is her saved contact. A code then arrives from your messaging app.</p>`,
  choices:[
    {t:"Don't send the code. Call Linda by voice to check", s:"best"},
    {t:"Send it — it's Linda's real contact", s:"bad"},
    {t:"Send the code but ask her to delete it afterwards", s:"bad"}
  ],
  tells:["Her account may already be hacked; the hacker now wants yours","The code is a key to <i>your</i> account, not hers"],
  move:"Never share a one-time code with anyone, even a friend. A quick voice call shows whether it's really them."
},
{
  id:"grandkid-real", kind:"call", scam:false, app:"Phone", from:"Jamie 💙", sub:"Saved contact · 6:15 PM",
  body:`<div class="callwave"></div><p class="transcript">“Hi Grandma! Mom said you wanted the photos from my graduation. I'll bring them on Sunday — still okay for lunch?”</p><p class="note">You called him back on his saved number after a missed call. He asks for nothing.</p>`,
  choices:[
    {t:"Chat happily and confirm Sunday lunch", s:"best"},
    {t:"Hang up and demand the family safe word", s:"ok", why:"Safe words are for urgent money or secrecy requests. Here <i>you</i> called his saved number, and he asks for nothing."},
    {t:"Refuse to talk on the phone ever again", s:"bad", why:"Fear isn't the goal. You called a saved number and nothing is being asked, so this is safe."}
  ],
  tells:["You started the call, on a saved number","No money, no secrecy, no rush"],
  move:"The goal isn't to fear every call. When <b>you</b> called a number you trust and nothing is being asked, relax."
}
];
