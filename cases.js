/* Thrive: the case studies in the Experiment Zone. Every person here is made up.
   id    the address, as in experiment-zone.html#case-maya
   face  which portrait to use (they are in the "faces" block of experiment-zone.html)
   lab   the lab this case belongs to. Mixed cases have wing "ideas" and no lab
   q     the questions:
         p  the lab part it tests. A number is a part of this case's lab, 'artery' is another lab, 'pressure/4' is part 4 of another lab
         c  facts added to the person's chart before the question
         s  what happens next in the story
         o  the answers. The right one goes first, and the page shuffles them. With n: 2, the first two are right
         w  why, shown after answering */
window.ThriveCases = [

/* ================= HEART: run the heart ================= */
{ id: 'maya', name: 'Maya', age: 15, face: 58, lab: 'pump', t: 'Winded in the first half',
  s: 'Maya joined the soccer team three weeks ago. She gets winded fast and wonders if something is wrong with her heart.',
  end: 'Maya’s heart is doing its job. It pumps more blood when her legs ask for more, and training will make each beat stronger.',
  q: [
  { p: 1, s: 'Her coach asks the team what happens to blood that has just come back from tired legs.', q: 'Where does it go first?', o: ['Right side of the heart, then the lungs', 'Left side of the heart, then the legs again', 'Straight to the lungs without passing the heart', 'Left side of the heart, then the lungs'], w: 'Used blood enters the right side, which sends it to the lungs for oxygen. Then the left side sends it out to the body.' },
  { p: 2, c: [['Pulse sitting', '76'], ['Pulse sprinting', '182']], q: 'Why does her pulse jump so high in a sprint?', o: ['Her muscles need several times more blood each minute', 'Her heart is leaking', 'Her lungs have stopped filling', 'Her blood gets thicker when she runs'], w: 'Working muscles need far more oxygen. The heart answers by beating faster and pushing out more with each beat.' },
  { p: 3, c: [['Rhythm strip', '8 even spikes in 6 seconds']], s: 'At a check-up the nurse prints a short rhythm strip while Maya rests.', q: 'What is her heart rate on the strip?', o: ['80, steady', '48, steady', '80, uneven', '160, steady'], w: 'Count the spikes in 6 seconds and multiply by 10. Eight spikes means 80, and even gaps mean a steady rhythm.' },
  { p: 4, q: 'Which of these would mean stopping play and calling 911?', o: ['Chest pressure with sweating that doesn’t ease with rest', 'Red cheeks after a sprint', 'A fast pulse that settles after five minutes', 'Sore legs the next day'], w: 'Chest pressure with sweating can be a heart emergency at any age. Flushed cheeks, a pulse that settles and sore legs are normal after hard exercise.' },
  { p: 'pulse', s: 'Maya checks her own pulse every Sunday morning before she gets up.', q: 'After months of training it drops from 76 to 64. What does that suggest?', o: ['Her heart pumps more with each beat, so it needs fewer beats', 'Her heart is getting weaker', 'She is counting wrong, because pulse never changes', 'She needs more salt'], w: 'A trained heart moves more blood per beat. From age 10 up, 60 to 100 is the usual resting range, and athletes can sit at 40 to 60.' }] },

{ id: 'darius', name: 'Darius', age: 17, face: 17, lab: 'pump', t: 'The heart that skipped',
  s: 'Darius felt his heart flutter twice this week. It lasted a few minutes each time, once while he was just sitting in class.',
  end: 'Darius was right not to ignore it. An uneven beat at rest is worth a visit, and a strip recorded during the flutter helps the doctor see what’s going on.',
  q: [
  { p: 3, c: [['Rhythm strip', '9 spikes in 6 seconds, uneven gaps']], s: 'The clinic records a strip during one of the flutters.', q: 'What stands out?', o: ['The gaps between beats are uneven', 'The rate is far above 100', 'The rate is below 60', 'There are no beats at all'], w: 'Nine spikes is about 90 beats a minute, which is in the usual range. The uneven spacing is the clue, not the speed.' },
  { p: 1, s: 'The doctor explains that valves click shut to keep blood moving one way.', q: 'Blood in the left ventricle should go where next?', o: ['Out to the body', 'Back to the left atrium', 'To the lungs', 'To the right ventricle'], w: 'The left ventricle is the strongest chamber because it pushes blood around the whole body. Valves stop it from going backward.' },
  { p: 2, q: 'If an uneven beat gives the heart less time to fill, what happens to the blood pushed out per beat?', o: ['It goes down', 'It goes up', 'It stays exactly the same', 'It turns blue'], w: 'Less filling time means less blood in each push. That’s why some people feel dizzy or tired during a rhythm problem.' },
  { p: 4, n: 2, q: 'Which two signs during a flutter would mean calling 911?', o: ['Fainting', 'Chest pain with trouble breathing', 'Feeling bored', 'A flutter that already stopped, with no other signs'], w: 'Fainting, or chest pain with trouble breathing, needs emergency help. A brief flutter with nothing else still deserves an appointment soon.' },
  { p: 'pulse', s: 'The doctor asks Darius to check his pulse the next time it happens.', q: 'What should he write down?', o: ['Beats per minute, and whether the beat felt even', 'Only the time of day', 'His shoe size and weight', 'Nothing, because phones do it better'], w: 'Rate and rhythm are both clues. Two fingers on the wrist can pick up both.' }] },

{ id: 'rosa', name: 'Rosa', age: 16, face: 73, lab: 'pump', t: 'Grandpa says it’s only heartburn',
  s: 'Rosa is home with her grandfather, 71. He is pale, sweating and rubbing his chest. He says it’s heartburn and wants to lie down.',
  end: 'Rosa called 911 within minutes. With a heart attack, every minute counts, and it’s always better to call and be wrong.',
  q: [
  { p: 4, c: [['Signs', 'Chest pressure, sweating, pale']], q: 'What should Rosa do first?', o: ['Call 911 now', 'Wait an hour to see if it passes', 'Drive him to the clinic tomorrow', 'Make him walk around the block'], w: 'Chest discomfort with sweating and pale skin can be a heart attack. People often talk themselves out of it. Call right away.' },
  { p: 1, s: 'The paramedic explains that a clot may be blocking a small artery that feeds the heart itself.', q: 'What does that patch of heart muscle stop getting?', o: ['Blood with fresh oxygen', 'Signals from the stomach', 'Used blood from the legs', 'Air straight from the windpipe'], w: 'Fresh blood leaves the left side of the heart, and some of it goes right into the heart’s own arteries. Block one and that muscle starts to starve.' },
  { p: 3, c: [['Rhythm strip', '11 even spikes in 6 seconds']], q: 'In the ambulance they print a strip. How fast is his heart?', o: ['110, steady', '55, steady', '11, steady', '110, uneven'], w: 'Eleven spikes times 10 is 110 beats a minute. That is fast for someone lying still.' },
  { p: 2, q: 'If part of the pumping muscle is hurt, how does the heart often try to keep up?', o: ['It beats faster', 'It stops needing oxygen', 'It grows a new valve', 'It sends blood backward'], w: 'If each beat moves less blood, more beats can cover some of the gap. That’s one reason his pulse is high.' },
  { p: 'artery', q: 'Months later, what helps keep his other arteries clear?', n: 3, o: ['Not smoking', 'Taking his medication as prescribed', 'Moving most days', 'Skipping check-ups when he feels fine'], w: 'Plaque builds up slowly, and habits and medication both slow it down. Feeling fine doesn’t mean arteries are clear.' }] },

/* ================= HEART: under pressure ================= */
{ id: 'imran', name: 'Imran', age: 16, face: 30, lab: 'pressure', t: 'A high number at the pharmacy',
  s: 'Imran tried the blood pressure machine at the pharmacy for fun, right after running for the bus with an energy drink in his hand. The number was high.',
  end: 'One rushed reading didn’t tell the whole story. Calm, repeated readings did, and a few changes brought Imran’s numbers down.',
  q: [
  { p: 1, c: [['First reading', '138/84'], ['Just before', 'Running, energy drink']], q: 'Why might this reading be misleading?', o: ['He had just been running and had caffeine', 'Machines never work', 'Blood pressure can’t be measured in teens', 'He was sitting down'], w: 'Movement, caffeine, stress and talking all push a reading up. Sit quietly for five minutes first, with your arm supported.' },
  { p: 1, s: 'A nurse takes it again with a cuff and a stethoscope. The thumping starts at 132 and stops at 82.', q: 'How is that written?', o: ['132/82', '82/132', '214', '50'], w: 'The first thump is the top number, when the heart squeezes. The last thump is the bottom number, when it rests.' },
  { p: 2, c: [['Averages at 3 visits', '132/82']], q: 'He averages 132/82 at three calm visits. For someone aged 13 or older, where does that fall?', o: ['High', 'Normal', 'Too low', 'It can’t be sorted without his height'], w: 'From age 13, 130/80 or more counts as high, the same line used for adults in Canada. It needs to be confirmed over time, not from one try.' },
  { p: 3, n: 3, q: 'Which three changes would you try first?', o: ['Less salty, packaged food', 'Being active most days', 'Regular sleep', 'Holding his breath during readings'], w: 'Salt, movement and sleep all nudge blood pressure. Small drops add up when you combine them.' },
  { p: 4, s: 'Imran says he feels totally fine, so why bother?', q: 'What’s the best answer?', o: ['High pressure can quietly harm the brain, eyes, heart and kidneys', 'It only matters if his arm hurts', 'It only matters after age 60', 'Feeling fine proves the machine is broken'], w: 'High blood pressure usually has no symptoms. The harm builds over years, in places you can’t feel.' }] },

{ id: 'lena', name: 'Lena', age: 14, face: 88, lab: 'pressure', t: 'Dad won’t take his pills',
  s: 'Lena’s dad was told he has high blood pressure. He feels well, so he stopped his medication after a week.',
  end: 'Lena’s dad talked with his pharmacist, went back to his medication and started walking with Lena after dinner.',
  q: [
  { p: 2, c: [['Dad’s average', '152/96']], q: 'Where does 152/96 fall?', o: ['High', 'Normal', 'A little raised, but under the line', 'Low'], w: 'In Canada the line for adults is 130/80. He is well above it on both numbers.' },
  { p: 4, n: 3, q: 'Which three body parts can years of high pressure damage?', o: ['Kidneys', 'Eyes', 'Brain', 'Fingernails'], w: 'All three are full of tiny blood vessels that don’t handle constant high pressure well.' },
  { p: 3, c: [['Weeks later', '139/88']], s: 'He cuts back on salt and starts walking. His average drops, but it’s still above the line.', q: 'What does that tell him?', o: ['The habits are helping, and he may still need medication too', 'Habits are useless', 'He can stop everything now', 'He should add salt back'], w: 'Habits and medication work together. Needing a pill isn’t a failure, and stopping one should be a talk with a doctor or pharmacist.' },
  { p: 1, s: 'Dad measures at home. He crosses his legs, talks on the phone and puts the cuff over his sweater.', q: 'What should Lena suggest?', o: ['Sit quietly, feet flat, cuff on bare skin, no talking', 'Stand up and swing the arm first', 'Measure right after coffee', 'Take one reading a year'], w: 'Small mistakes can push a reading up. Sit for five minutes, support the arm and take more than one reading.' },
  { p: 'artery', q: 'What does untreated high pressure do to artery walls over time?', o: ['Damages them, so plaque builds up more easily', 'Makes them wider and cleaner', 'Turns them into veins', 'Nothing at all'], w: 'High pressure wears on the lining. Plaque settles there, the path narrows and the heart has to push even harder.' }] },

{ id: 'kwame', name: 'Kwame', age: 18, face: 59, lab: 'pressure', t: 'The drooping smile',
  s: 'Kwame is on a video call with his aunt, 58. Halfway through, one side of her face droops and her words come out jumbled.',
  end: 'Kwame called 911 for her and noted the time it started. Fast treatment can save a lot of brain.',
  q: [
  { p: 4, c: [['Signs', 'Face drooping, jumbled speech']], q: 'Which organ is in trouble right now?', o: ['The brain', 'The kidneys', 'The stomach', 'The lungs'], w: 'These are signs of a stroke, when blood stops reaching part of the brain. High blood pressure is a leading cause.' },
  { p: 'pump/4', q: 'What should happen next?', o: ['Call 911 and note when it started', 'Tell her to nap and call back later', 'Book a clinic visit for Monday', 'Tell her to drink water and stretch'], w: 'Remember FAST: Face drooping, Arms that can’t both rise, Speech jumbled, Time to call 911. The start time helps the hospital choose a treatment.' },
  { p: 1, c: [['In hospital', '178/104']], q: 'What does the 178 measure?', o: ['Pressure when the heart squeezes', 'Pressure when the heart rests', 'Her pulse', 'Her blood sugar'], w: 'The top number is the push during a beat. The bottom number, 104 here, is the pressure between beats.' },
  { p: 2, c: [['Last year’s averages', '146/90']], s: 'Her chart shows that nobody followed up last year.', q: 'What should have happened back then?', o: ['A follow-up, because 146/90 is above the 130/80 line', 'Nothing, because it was under 150', 'Nothing, because she felt fine', 'More salt'], w: 'Readings that stay above 130/80 deserve a plan, even with no symptoms.' },
  { p: 3, s: 'She recovers well. Kwame wants to support her at home.', q: 'Which idea fits the lab best?', o: ['Cook lower-salt meals, walk together and set a pill reminder', 'Only buy a new blood pressure cuff', 'Swap her pills for vitamins', 'Avoid all movement'], w: 'Several small changes plus medication lower pressure more than any one of them alone.' }] },

/* ================= LUNGS: open the airway ================= */
{ id: 'jaspreet', name: 'Jaspreet', age: 13, face: 3, lab: 'airway', t: 'The 2 a.m. cough',
  s: 'Jaspreet has coughed every night for a month. It’s worse since the family’s new cat started sleeping on his bed.',
  end: 'It was asthma, and the cat and dust were setting it off at night. With a daily controller and a cat-free bedroom, Jaspreet sleeps through.',
  q: [
  { p: 1, s: 'He takes a breath in through his nose.', q: 'Where does oxygen finally cross into the blood?', o: ['In the tiny air sacs at the ends of the airways', 'In the windpipe', 'In the nose', 'In the heart'], w: 'Air travels nose, windpipe, bronchi, small airways, air sacs. Only the thin-walled sacs let oxygen cross into blood.' },
  { p: 2, c: [['At night', 'Cough, whistling sound']], q: 'What is making the whistling sound?', o: ['Air squeezing through narrowed airways', 'Water in the ears', 'Air in the stomach', 'His heart valves'], w: 'Tight muscle, swelling and mucus all narrow the tube. Air rushing through a small gap makes a wheeze.' },
  { p: 3, n: 2, q: 'Look around his bedroom. Which two are likely triggers?', o: ['The cat on the bed', 'Dusty stuffed animals', 'The water glass', 'The desk lamp'], w: 'Pet dander and dust mites are common triggers, and he breathes them in all night.' },
  { p: 4, c: [['Prescribed', 'Daily controller and a reliever']], s: 'After two good weeks he wants to stop the controller, because he feels fine.', q: 'What should he know?', o: ['Feeling fine means the controller is working', 'Controllers only work during an attack', 'The reliever does the same job', 'He can swap days with his brother’s inhaler'], w: 'The controller calms swelling a little each day. Stop it, and the swelling can creep back. Changes should go through his doctor.' },
  { p: 'plan/3', s: 'One night he needs his reliever twice and wakes up coughing.', q: 'Which zone is that?', o: ['Yellow: getting worse, follow the plan', 'Green: all good', 'No zone, because it’s night', 'Blue'], w: 'Night symptoms and extra reliever use are yellow-zone signs. The plan says what to change and when to call.' }] },

{ id: 'noah', name: 'Noah', age: 16, face: 66, lab: 'airway', t: 'Smoke season',
  s: 'Noah has asthma and works outside at a summer camp. Wildfire smoke has turned the sky orange, and the Air Quality Health Index is 8.',
  end: 'Noah moved the kids inside, kept his reliever in his pocket and checked the index each morning.',
  q: [
  { p: 'air', c: [['Air quality index', '8, high risk']], q: 'What should Noah do about the afternoon soccer game?', o: ['Move it inside or another day', 'Play harder so it ends sooner', 'Play as usual, since he feels fine', 'Cancel only if it rains'], w: 'From 7 to 10 the risk is high. People with asthma should cut back or reschedule hard exercise outside.' },
  { p: 3, q: 'Which other triggers might he meet at camp?', n: 3, o: ['Campfire smoke', 'Pollen', 'Mould in a damp cabin', 'Sunscreen in the bottle'], w: 'Smoke, pollen and mould are all common triggers. Everyone’s list is different, so it helps to keep track.' },
  { p: 2, c: [['After lunch', 'Tight chest, wheeze']], q: 'His chest tightens within minutes. Which change is quickest to happen, and quickest to undo?', o: ['Muscle around the airway squeezing', 'New airways growing', 'Bones shrinking', 'Lungs filling with blood'], w: 'The muscle can clamp down in minutes, and a reliever can relax it in minutes. Swelling takes longer to settle.' },
  { p: 4, q: 'Which inhaler does he reach for now?', o: ['The reliever', 'The controller only', 'Neither, he should run it off', 'Someone else’s, if it’s closer'], w: 'The reliever opens the airway fast. If it isn’t helping, or he can barely talk, that’s an emergency.' },
  { p: 1, s: 'A camper asks why smoke bothers lungs so much.', q: 'What’s special about the tiniest smoke particles?', o: ['They can travel all the way down to the air sacs', 'They get stuck in hair', 'They turn into oxygen', 'They only affect the nose'], w: 'Big bits get trapped in the nose and windpipe. The tiniest ones ride all the way to the air sacs.' }] },

{ id: 'chloe', name: 'Chloe', age: 17, face: 34, lab: 'airway', t: 'The vape in the bathroom',
  s: 'Chloe has had asthma since grade 2. She started vaping with friends this fall, and now she needs her reliever most days.',
  end: 'Chloe told her doctor everything, got help to quit and restarted her controller. Three months later she ran the 1,500 metres.',
  q: [
  { p: 3, q: 'What role does the vape play here?', o: ['It’s an airway trigger, like smoke', 'It’s a kind of controller', 'It’s only water, so nothing', 'It cleans out mucus'], w: 'Vape aerosol irritates airways and can carry nicotine and other chemicals. With asthma, that means more flare-ups.' },
  { p: 4, c: [['Reliever use', 'Most days'], ['Controller', 'Stopped in September']], q: 'What does needing a reliever most days tell us?', o: ['Her asthma isn’t under control', 'Her reliever is the best medicine for her', 'She should share it less', 'Her asthma is gone'], w: 'A reliever opens the airway for a few hours but doesn’t calm the swelling. Frequent use is a signal to see someone.' },
  { p: 2, q: 'Her airways are swollen, but the muscle is relaxed after a puff. How open are they?', o: ['Partly open, because swelling and mucus are still there', 'Fully open', 'Fully closed', 'Wider than before she had asthma'], w: 'In the lab, relaxing the muscle never got airflow all the way back. Swelling and mucus need the controller.' },
  { p: 1, q: 'Put her problem on the map. Which tubes are narrowing?', o: ['The bronchi and smaller airways in her lungs', 'The tube from mouth to stomach', 'The veins in her arms', 'The windpipe only'], w: 'Asthma affects the branching airways inside the lungs, past the windpipe.' },
  { p: 'quit', s: 'She worries that the damage is already done.', q: 'What does the research on quitting smoking show?', o: ['The body starts to recover within the first day, and keeps going', 'Nothing improves for ten years', 'Only people under 12 recover', 'Lungs get worse after quitting'], w: 'After someone stops smoking, heart rate drops in minutes, and coughing and breathlessness ease over months. Quash and CAMH help young people quit vaping too.' }] },

/* ================= LUNGS: asthma action plan ================= */
{ id: 'ethan', name: 'Ethan', age: 14, face: 23, lab: 'plan', t: 'The puff that went nowhere',
  s: 'Ethan says his inhaler doesn’t work. He sprays it at his open mouth, takes a quick gasp and lets it straight out.',
  end: 'The medicine was fine. With a spacer and slow breaths, it finally reached Ethan’s lungs.',
  q: [
  { p: 1, q: 'What’s the biggest problem with his technique?', o: ['Most of the medicine never gets to his lungs', 'He uses the wrong hand', 'The inhaler is upside down', 'He should swallow the spray'], w: 'A quick gasp leaves the spray in the mouth and throat. A spacer holds the puff so he can breathe it in slowly.' },
  { p: 1, s: 'He tries again with a spacer. He has pressed once and breathed in slowly.', q: 'What comes next?', o: ['Hold his breath for about 10 seconds', 'Press three more times quickly', 'Cough hard', 'Shake the spacer'], w: 'Holding for about 10 seconds lets the medicine settle in the small airways. Wait 30 to 60 seconds before a second puff.' },
  { p: 2, c: [['Personal best', '400'], ['Today', '340']], q: 'What percent of his personal best is 340?', o: ['85%, so green', '75%, so yellow', '34%, so red', '60%, so yellow'], w: '340 divided by 400 is 0.85. On Asthma Canada’s plan, 80% and up is green.' },
  { p: 3, q: 'Which morning report matches the green zone?', o: ['Slept through, no cough, played at recess', 'Woke up twice coughing', 'Short of breath on the stairs', 'Used the reliever before breakfast'], w: 'Green means no symptoms, normal sleep and normal activity.' },
  { p: 4, s: 'Ethan’s teacher asks what to do if he has an attack at school.', q: 'What should be ready every day?', o: ['His reliever and spacer close by, and a copy of his plan', 'His reliever locked in the office', 'A paper bag to breathe into', 'Only a phone number'], w: 'Minutes matter. The reliever has to be within reach, and the adults around him need to know the plan.' }] },

{ id: 'sofia', name: 'Sofia', age: 15, face: 85, lab: 'plan', t: 'Three days of numbers',
  s: 'Sofia has a cold. She keeps blowing into her peak flow meter each morning, because colds often set off her asthma.',
  end: 'Sofia spotted the drop two days before she felt really sick. That’s what a plan is for.',
  q: [
  { p: 2, c: [['Personal best', '350'], ['Monday', '340'], ['Tuesday', '250']], q: 'What percent is Tuesday’s number?', o: ['About 71%', 'About 97%', 'About 50%', 'About 35%'], w: '250 divided by 350 is about 0.71. That’s below 80%, even though she only feels a bit stuffy.' },
  { p: 3, q: 'What zone is she in on Tuesday?', o: ['Yellow', 'Green', 'Red', 'There is no zone for a cold'], w: 'From 60% to 80% is yellow. It means act now, before it gets worse. Some printed plans draw the red line at 50%, so she follows her own.' },
  { p: 1, s: 'Her plan says to take two puffs of her reliever.', q: 'How long should she wait between puffs?', o: ['30 to 60 seconds', 'No time at all', 'One hour', 'Until tomorrow'], w: 'The inhaler’s valve needs time to refill, and the first puff starts to open the way for the second.' },
  { p: 4, c: [['Wednesday', '190'], ['Signs', 'Can’t finish a sentence']], q: 'On Wednesday she can only say two words at a time. The reliever didn’t help. What now?', o: ['Call 911 and keep following the plan’s emergency steps', 'Go back to bed', 'Wait for her next check-up', 'Have a hot shower and try again tonight'], w: 'Trouble speaking and a reliever that doesn’t work are red-zone signs. 190 is 54% of her best. This is an emergency.' },
  { p: 'airway/2', q: 'What is likely happening inside her airways?', o: ['Tight muscle, swelling and mucus all at once', 'Only a tickle in her throat', 'Her lungs are too full of oxygen', 'Her airways have become wider'], w: 'A cold can swell the lining and add mucus, and then the muscle clamps down. Together they block most of the air.' }] },

{ id: 'amir', name: 'Amir', age: 12, face: 78, lab: 'plan', t: 'Gym class, last lap',
  s: 'Amir stops halfway through the last lap. He’s leaning on his knees and wheezing. You’re the closest person to him.',
  end: 'You stayed calm, sat Amir up, got his reliever and stayed until he was better. That’s first aid anyone can learn.',
  q: [
  { p: 4, q: 'What do you do first?', o: ['Help him sit upright and get his reliever', 'Lay him flat on his back', 'Tell him to finish the lap', 'Leave him alone to rest'], w: 'Sitting up makes breathing easier. Get the reliever fast, send someone for a teacher and don’t leave him alone.' },
  { p: 1, s: 'His spacer is in his bag. His hands are shaking.', q: 'What helps the medicine reach his lungs?', o: ['One puff at a time into the spacer, breathed in slowly', 'All the puffs at once', 'Spraying it near his nose', 'Taking the cap off after pressing'], w: 'One puff, slow breath in, hold, breathe out. Then the next puff.' },
  { p: 3, c: [['After the reliever', 'Talking normally, slight cough']], q: 'Ten minutes later he can talk in full sentences but still coughs a little. Which zone is he in?', o: ['Yellow, so rest, watch him and follow his plan', 'Green, so back to running', 'Red, and nothing can help', 'He doesn’t have a zone'], w: 'He’s better but not symptom-free. No more running today, and his parents should know.' },
  { p: 2, c: [['Personal best', '300'], ['After class', '225']], q: 'The nurse has him blow a peak flow. What does 225 mean?', o: ['75% of his best, still yellow', '90% of his best, green', '25% of his best, red', 'Peak flow doesn’t need a personal best'], w: '225 divided by 300 is 0.75. The same number could be fine for someone smaller, which is why personal best matters.' },
  { p: 'airway/3', s: 'It happens every time the class runs outside in the cold.', q: 'What should Amir tell his doctor?', o: ['Cold air and hard exercise set off his symptoms', 'He should never exercise again', 'He is just lazy', 'Nothing, because it went away'], w: 'Exercise and cold air are common triggers. With the right plan, most people with asthma can play any sport.' }] },

/* ================= SUGAR: a day on the graph ================= */
{ id: 'zara', name: 'Zara', age: 14, face: 26, lab: 'balance', t: 'Shaky in science class',
  s: 'Zara has type 1 diabetes. She took insulin for lunch, then got called to a meeting and only ate half of it. Now she’s sweaty, shaky and snapping at her lab partner.',
  end: 'Zara treated the low, waited, checked again and ate the rest of her lunch. Her partner now knows where the juice is.',
  q: [
  { p: 4, q: 'What do shaky, sweaty and cranky point to?', o: ['Low blood sugar', 'High blood sugar', 'A cold', 'Too much sleep'], w: 'Lows come on fast. The body sends out adrenaline, which causes shaking, sweating and a racing heart.' },
  { p: 3, c: [['Meter', '3.2 mmol/L']], q: 'What should she have right now?', o: ['About 15 g of fast sugar, like glucose tablets or 2/3 cup of juice', 'A chicken sandwich', 'More insulin', 'A glass of water'], w: 'Below 4.0 is low. Fast sugar works in minutes. Fat and protein slow it down, and more insulin would be dangerous.' },
  { p: 3, s: 'She drinks the juice.', q: 'What’s the next step?', o: ['Wait 15 minutes, then check again', 'Go straight to gym class', 'Drink juice until the bell rings', 'Take insulin for the juice'], w: 'Sugar needs about 15 minutes to show up. If she’s still under 4.0, she repeats it.' },
  { p: 2, q: 'Why did this happen today?', o: ['Her insulin was matched to a full lunch, but she ate half', 'She ate too much', 'Science class uses up insulin', 'Her pancreas made too much insulin'], w: 'Insulin and carbs have to match. Half the carbs with all the insulin sends the line down.' },
  { p: 1, c: [['Lunch', '60 g of carbs']], q: 'She had planned 60 g and ate half. How many grams did she miss?', o: ['30 g', '15 g', '60 g', '6 g'], w: 'Half of 60 is 30 g, about the same as two slices of bread.' }] },

{ id: 'liam', name: 'Liam', age: 16, face: 18, lab: 'balance', t: 'Pizza night, high morning',
  s: 'Liam uses an insulin pump. After pizza and pop with friends, he guessed the carbs and went to bed. He woke up thirsty and went to the bathroom three times.',
  end: 'Liam looked up the real numbers, fixed his guess with his care team and still goes to pizza night.',
  q: [
  { p: 4, c: [['Morning', '17.4 mmol/L'], ['Signs', 'Thirsty, peeing a lot']], q: 'What’s going on?', o: ['High blood sugar', 'Low blood sugar', 'He drank too much water', 'A normal morning'], w: 'When sugar is high, the kidneys flush it out with water. That makes you pee more and feel thirsty.' },
  { p: 1, c: [['Pizza, 3 slices', 'about 90 g'], ['Pop, 1 can', 'about 40 g'], ['His guess', '70 g']], q: 'How far off was his guess?', o: ['About 60 g too low', 'About 60 g too high', 'About 20 g too low', 'It was right'], w: '90 plus 40 is 130 g, and he guessed 70. Drinks are easy to forget.' },
  { p: 2, q: 'What did that do to his blood sugar line?', o: ['There was too little insulin, so it climbed and stayed up', 'It dropped below 4', 'It stayed flat', 'Nothing, because pumps fix everything'], w: 'A pump gives the dose it’s told. If the carb count is too low, so is the insulin.' },
  { p: 'insulin', q: 'What is all that extra sugar doing while insulin is short?', o: ['Staying in the blood, because cell doors are closed', 'Turning into water', 'Hiding in the bones', 'Feeding cells even faster'], w: 'Insulin opens the doors. Without enough, cells go hungry while sugar piles up outside.' },
  { p: 3, s: 'His friend has heard that people with diabetes always need sugar when they feel bad.', q: 'Would juice help Liam right now?', o: ['No. Juice treats lows, and he is high', 'Yes, always', 'Yes, but only orange juice', 'Only if it’s warm'], w: 'Check first, then act. At 17.4 he needs his high blood sugar plan. Vomiting, belly pain or fast breathing with highs is an emergency.' }] },

{ id: 'ava', name: 'Ava', age: 17, face: 49, lab: 'balance', t: 'Game day math',
  s: 'Ava plays basketball and has type 1 diabetes. Tonight’s game is at 7, and she always goes low in the third quarter.',
  end: 'With a snack, a plan from her diabetes team and glucose tabs on the bench, Ava finished the game.',
  q: [
  { p: 2, q: 'Why does playing hard lower her blood sugar?', o: ['Working muscles pull in more sugar and use insulin better', 'Sweat is made of sugar', 'Basketball stops digestion for good', 'Shoes affect insulin'], w: 'Active muscles are sugar-hungry. The same dose of insulin goes further when she moves.' },
  { p: 1, n: 2, q: 'She wants about 30 g of carbs before the game. Which two add up to 30?', o: ['1 slice of bread (15 g)', '½ cup of grapes (15 g)', 'Chicken (0 g)', 'Carrot sticks (almost 0 g)'], w: 'Bread and grapes bring 15 g each. Chicken and carrots are good food, but they barely move the line.' },
  { p: 4, s: 'In the second quarter her teammate notices something.', q: 'Which sign should worry them most?', o: ['She’s confused and stumbling', 'She’s sweating like everyone else', 'She’s breathing hard after a sprint', 'She’s cheering loudly'], w: 'Sweat and hard breathing are normal in a game. Confusion can mean a serious low.' },
  { p: 3, c: [['Meter', '3.6 mmol/L']], q: 'She checks: 3.6. What now?', o: ['Sit out, take 15 g of fast sugar, recheck in 15 minutes', 'Play on and check after the game', 'Eat a burger', 'Take insulin and sit down'], w: 'Under 4.0 means stop and treat. She goes back once she’s above 4.0 and feels right.' },
  { p: 3, s: 'Her coach asks what to do if she ever passes out.', q: 'What’s the right answer?', o: ['Turn her on her side, give glucagon if there’s a kit, call 911, and give nothing by mouth', 'Pour juice into her mouth', 'Give insulin', 'Let her sleep it off'], w: 'Someone who’s unconscious can choke. Glucagon raises blood sugar without swallowing.' }] },

/* ================= SUGAR: which type ================= */
{ id: 'oliver', name: 'Oliver', age: 11, face: 77, lab: 'type', t: 'Thirsty all the time',
  s: 'In three weeks Oliver has gone from fine to exhausted. He’s always thirsty, wets the bed again and his jeans are falling off.',
  end: 'Oliver has type 1 diabetes. His family caught it early, he started insulin the same day and he’s back at school.',
  q: [
  { p: 1, c: [['Signs', 'Thirst, peeing, weight loss'], ['Random blood sugar', '24 mmol/L']], q: 'In the lab you had two sliders. Which setting fits Oliver?', o: ['Almost no insulin made, doors working fine', 'Lots of insulin made, doors stiff', 'Lots of insulin made, doors fine', 'It’s set by how much candy he ate'], w: 'Fast onset, weight loss and a very high reading in a child point to type 1. The immune system attacks the cells that make insulin.' },
  { p: 2, c: [['A1C', '10.8%']], q: 'His A1C is 10.8%. What does the A1C show?', o: ['Average blood sugar over about three months', 'Blood sugar in the last ten minutes', 'How much insulin he makes', 'His iron level'], w: 'Sugar sticks to red blood cells, which live about three months. In adults 6.5% or more means diabetes. In a child this sick, nobody waits for an A1C.' },
  { p: 3, s: 'His mom asks if the birthday cake caused it.', q: 'What’s true?', o: ['No food or habit caused it, and it couldn’t have been prevented', 'Yes, sugar causes type 1', 'It came from not exercising', 'He caught it at school'], w: 'We don’t fully know why type 1 starts. Genes and environment may play a part. Nobody is to blame.' },
  { p: 4, q: 'Once he’s settled, how often will his A1C usually be checked?', o: ['About every 3 months', 'Every day', 'Once in his life', 'Only if he feels sick'], w: 'About every three months gives new red blood cells time to show a change. Daily checks use a meter or sensor instead.' },
  { p: 'balance/4', s: 'Before the diagnosis, he had stomach pain, vomiting and deep, fast breathing.', q: 'What does that mean?', o: ['It’s an emergency, because very high sugar can turn dangerous', 'He had a cold', 'He needed a snack', 'He was low'], w: 'Without insulin the body burns fat and acids build up. That’s diabetic ketoacidosis, and it needs a hospital right away.' }] },

{ id: 'priya', name: 'Priya', age: 19, face: 25, lab: 'type', t: 'The family pattern',
  s: 'Priya’s mom, uncle and grandmother all have type 2 diabetes. Priya feels fine, but she wants to know where she stands.',
  end: 'Priya’s result was in the prediabetes range. She has time, a plan and a cousin who joined her dance class.',
  q: [
  { p: 3, n: 2, q: 'Which two of her risk factors can’t she change?', o: ['Her family history', 'Getting older', 'How much she moves', 'Whether she smokes'], w: 'You can’t swap your genes or your age. Movement, food, sleep and smoking are the parts with some room to move.' },
  { p: 2, c: [['A1C', '6.2%']], q: 'Her A1C is 6.2%. What range is that?', o: ['Prediabetes', 'Diabetes', 'No concern', 'Too low'], w: 'From 6.0% to 6.4% is prediabetes. Diabetes starts at 6.5%, and without symptoms it’s confirmed with a second test.' },
  { p: 1, q: 'What’s probably starting to happen in her body?', o: ['Doors are getting stiff, so the pancreas works harder', 'Her immune system is attacking her pancreas', 'Her body has stopped making insulin', 'Her cells have no doors'], w: 'Insulin resistance comes first. The pancreas covers for it for years, and sugar creeps up when it can’t keep up.' },
  { p: 3, q: 'What gives her the best odds of holding off type 2?', o: ['Moving more, eating well and sleeping enough', 'Skipping breakfast forever', 'Taking her uncle’s medication', 'Nothing, because it’s in her genes'], w: 'Genes load the dice but don’t decide the game. Daily habits lower the risk of type 2, even with a family history.' },
  { p: 4, s: 'Her grandmother hasn’t had an eye exam in years because she sees well.', q: 'Why should she go anyway?', o: ['Diabetes can harm the back of the eye before sight changes', 'Diabetes changes eye colour', 'Glasses lower blood sugar', 'She doesn’t need to'], w: 'Small vessels in the eye can leak with no warning. Early treatment can protect sight.' }] },

{ id: 'marcus', name: 'Marcus', age: 16, face: 41, lab: 'type', t: 'Type 2 at sixteen',
  s: 'Marcus went in for a sports physical and came out with a diagnosis: type 2 diabetes. He thought only adults got that.',
  end: 'Marcus has a team, a plan and better numbers. He also has a good comeback for jokes about diabetes.',
  q: [
  { p: 2, c: [['A1C', '7.1%'], ['Fasting sugar', '7.6 mmol/L']], q: 'Two tests were both over the line. What are the lines?', o: ['A1C 6.5% and fasting 7.0', 'A1C 5.0% and fasting 4.0', 'A1C 9.0% and fasting 11.0', 'A1C 6.0% and fasting 5.0'], w: 'Two different tests in the diabetes range on the same day confirm it.' },
  { p: 1, q: 'Which sliders match early type 2?', o: ['Plenty of insulin made, stiff doors', 'No insulin made, doors fine', 'No insulin and no doors', 'Both at 100%'], w: 'His pancreas is working overtime because his cells don’t respond well. Over years it can tire out.' },
  { p: 3, s: 'A classmate says he did this to himself.', q: 'What’s fair to say?', o: ['Family history, income, food access and stress all play a part, along with habits', 'It’s all about willpower', 'Only sugar matters', 'Only lazy people get it'], w: 'Where you live, what your family can afford and your genes all shape risk. Blame doesn’t lower anyone’s blood sugar.' },
  { p: 4, n: 3, q: 'Which three check-ups protect him over the years?', o: ['Eye exam', 'Kidney test on urine and blood', 'Foot check', 'Hearing test every week'], w: 'High sugar harms small vessels and nerves. Eyes, kidneys and feet show it first.' },
  { p: 'insulin', s: 'His doctor starts a medication and he begins walking to school.', q: 'What does walking do for the stiff doors?', o: ['Helps muscles take in sugar with less insulin', 'Locks them', 'Replaces his pancreas', 'Nothing unless he sweats for hours'], w: 'Active muscles respond better to insulin, and the effect lasts into the next day.' }] },

/* ================= GUT: ride the food tube ================= */
{ id: 'grace', name: 'Grace', age: 13, face: 93, lab: 'digest', t: 'Five days without going',
  s: 'Grace hasn’t pooped in five days. She lives on plain noodles and chicken nuggets and doesn’t like using the school bathroom.',
  end: 'More plants, more water, a daily walk and going when she needs to. Within two weeks Grace’s gut was back on track.',
  q: [
  { p: 1, q: 'Which stop on the route takes the water out and has become a traffic jam?', o: ['The large intestine', 'The stomach', 'The food pipe', 'The mouth'], w: 'The large intestine soaks up water. Food can spend a day or two here, and longer when things slow down.' },
  { p: 4, c: [['Food', 'Plain noodles, nuggets'], ['Water', 'About 2 cups a day']], q: 'Why does waiting make it harder to go?', o: ['The longer it sits, the more water gets pulled out', 'The body turns it into bone', 'The stomach pushes it back up', 'Cold weather freezes it'], w: 'More time means drier, harder poop. Holding it in at school adds even more time.' },
  { p: 4, s: 'She adds a big scoop of bran but still drinks very little.', q: 'What might happen?', o: ['It could get worse, because fibre needs water to work', 'Instant cure', 'She won’t need vegetables again', 'Fibre turns into sugar'], w: 'You saw it in the lab: high fibre with low water still made hard pebbles. Raise both together, slowly.' },
  { p: 2, q: 'Why does fibre reach the large intestine when the rest of her noodles don’t?', o: ['Our enzymes can’t cut fibre', 'Fibre is too small to notice', 'Fibre is made of fat', 'Amylase digests it first'], w: 'Amylase cuts starch but not fibre. Fibre arrives whole, holds water and feeds friendly bacteria.' },
  { p: 3, s: 'Her friend thinks constipation means she isn’t absorbing any food.', q: 'Where does most absorbing happen?', o: ['On the villi of the small intestine, before the traffic jam', 'In the large intestine only', 'In the stomach', 'In the food pipe'], w: 'Villi take in most nutrients in the small intestine. By the large intestine, it’s mostly water, fibre and bacteria.' }] },

{ id: 'kenji', name: 'Kenji', age: 15, face: 48, lab: 'digest', t: 'The milkshake mystery',
  s: 'Every time Kenji has a milkshake, he gets bloated and gassy and has to run to the bathroom an hour later. Cheese doesn’t bother him much.',
  end: 'Kenji makes less lactase than he used to. Lactose-free milk and smaller servings mean milkshakes are back on the menu.',
  q: [
  { p: 2, q: 'Which enzyme is he likely low on?', o: ['Lactase', 'Lipase', 'Amylase', 'Protease'], w: 'Lactase cuts lactose, the sugar in milk. Many people make less of it as they grow up.' },
  { p: 1, q: 'If lactose isn’t cut in the small intestine, where does it go next?', o: ['Into the large intestine', 'Back to the stomach', 'Into the lungs', 'Straight into blood'], w: 'Uncut lactose is too big to absorb, so it rides on to the large intestine.' },
  { p: 4, s: 'There, bacteria feast on it and it pulls in water.', q: 'What does that cause?', o: ['Gas and loose poop', 'Hard pebbles', 'Stronger bones', 'Nothing'], w: 'Bacteria make gas from the sugar, and extra water makes everything looser and faster.' },
  { p: 3, q: 'His villi are healthy and tall. How is that different from celiac disease?', o: ['In celiac disease the immune system flattens the villi', 'In celiac disease villi grow too long', 'They are the same illness', 'Celiac disease only affects the stomach'], w: 'Lactose intolerance is a missing tool. Celiac disease damages the surface itself.' },
  { p: 'flare/3', q: 'Which test can check for lactose intolerance?', o: ['A hydrogen breath test', 'An X-ray of the arm', 'A hearing test', 'A blood pressure cuff'], w: 'When bacteria eat lactose they make hydrogen, and some of it ends up in your breath.' }] },

{ id: 'hana', name: 'Hana', age: 17, face: 14, lab: 'digest', t: 'Tired for no reason',
  s: 'Hana sleeps nine hours and is still wiped out. She’s low on iron, though she eats plenty of iron-rich food.',
  end: 'Hana had celiac disease. Six months without gluten and her iron is climbing, because her villi are growing back.',
  q: [
  { p: 3, c: [['Iron', 'Low'], ['Diet', 'Plenty of iron']], q: 'She eats enough iron, but it isn’t reaching her blood. Which part of the lab explains that?', o: ['Flattened villi leave less surface to absorb food', 'Her teeth are too strong', 'Iron is absorbed in the mouth', 'She drinks too much water'], w: 'Flat villi mean a small surface, so nutrients like iron slide right past.' },
  { p: 1, q: 'Which stop on the route is damaged?', o: ['The small intestine', 'The food pipe', 'The rectum', 'The mouth'], w: 'Celiac disease harms the lining of the small intestine, where most absorbing happens.' },
  { p: 'flare/3', s: 'The doctor suspects celiac disease. Hana wants to quit gluten today to see if it helps.', q: 'What should she do first?', o: ['Keep eating gluten until the tests are done', 'Quit gluten now and test later', 'Eat only bread', 'Skip testing'], w: 'The blood test looks for a reaction to gluten. Stop eating it too soon and the test can miss the disease.' },
  { p: 2, q: 'Gluten is a protein. Which enzymes normally work on protein?', o: ['Proteases', 'Lipases', 'Lactase', 'Bile'], w: 'Proteases cut protein, but gluten is hard to break fully. In celiac disease the immune system reacts to the leftover pieces.' },
  { p: 4, s: 'Going gluten free, she worries about losing the fibre from wheat bread.', q: 'Which swap keeps fibre up safely?', o: ['Beans, brown rice, vegetables and fruit', 'Barley soup', 'Rye crackers', 'White sugar'], w: 'Beans, brown rice and plants have fibre with no gluten. Barley and rye contain gluten.' }] },

/* ================= GUT: gut detective ================= */
{ id: 'isla', name: 'Isla', age: 16, face: 82, lab: 'flare', t: 'Not just nerves',
  s: 'Isla has had cramps and diarrhea for two months. Everyone says it’s exam stress. She has lost 5 kilograms and gets up at night to use the bathroom.',
  end: 'Isla has Crohn’s disease. It took courage to talk about it, and treatment has her back in the school play.',
  q: [
  { p: 2, n: 2, q: 'Which two signs say this is more than nerves?', o: ['Losing weight without trying', 'Waking at night to go', 'Butterflies before an exam', 'A rumbling stomach at noon'], w: 'Stress can upset a stomach, but it doesn’t usually wake you at night or drop your weight. Those need a doctor.' },
  { p: 3, c: [['Stool test', 'Calprotectin high']], q: 'What does a high calprotectin result suggest?', o: ['Inflammation in the gut', 'Too much sugar', 'A broken bone', 'Lactose intolerance'], w: 'Calprotectin comes from immune cells. High levels mean something in the gut is inflamed, so the next step is to look inside.' },
  { p: 1, c: [['Scope', 'Patches in the small and large intestine']], q: 'The scope shows sore patches with healthy gut in between, in both intestines. What does that match?', o: ['Crohn’s disease', 'Ulcerative colitis', 'Lactose intolerance', 'Acid reflux'], w: 'Crohn’s can turn up anywhere from mouth to anus, in patches. Colitis stays in the large intestine and runs without gaps.' },
  { p: 4, s: 'A friend tells her to cut out gluten to cure it.', q: 'What’s accurate?', o: ['Gluten drives celiac disease, which isn’t what she has', 'Gluten causes all gut disease', 'Crohn’s is a wheat allergy', 'Cutting gluten cures Crohn’s'], w: 'A gluten-free diet treats celiac disease. There’s no cure for Crohn’s yet, but medication can calm it for long stretches.' },
  { p: 'digest/3', q: 'Why might she be low on vitamins?', o: ['Sore patches in the small intestine absorb less', 'Vitamins are digested by cramps', 'She chews too much', 'Her large intestine makes too much iron'], w: 'Most nutrients are absorbed in the small intestine. When the lining is inflamed, less gets through.' }] },

{ id: 'mateo', name: 'Mateo', age: 18, face: 53, lab: 'flare', t: 'Blood in the bowl',
  s: 'Mateo has seen blood in the toilet for three weeks and has to rush to the bathroom ten times a day. He’s embarrassed, so he hasn’t told anyone.',
  end: 'Mateo has ulcerative colitis. He says the hardest part was the first sentence to his doctor. After that, it got easier.',
  q: [
  { p: 2, q: 'What should he do?', o: ['See a doctor soon', 'Wait until summer', 'Eat more red food', 'Keep it secret, since it’s normal'], w: 'Blood that keeps showing up is never something to sit on. A lot of blood, dizziness or a fever means going to emergency.' },
  { p: 1, c: [['Scope', 'Red from the rectum up, no gaps']], q: 'The inner lining is sore from the rectum upward with no healthy gaps. Which is it?', o: ['Ulcerative colitis', 'Crohn’s disease', 'Celiac disease', 'IBS'], w: 'Colitis almost always starts at the rectum, runs without breaks and affects only the inner lining of the large intestine.' },
  { p: 3, q: 'Which test let the doctor see that and take tiny samples?', o: ['Colonoscopy', 'Breath test', 'Blood pressure cuff', 'Eye exam'], w: 'A colonoscopy uses a thin camera. Samples under a microscope help confirm the type.' },
  { p: 'digest/4', q: 'Why is his poop so loose?', o: ['The sore lining can’t soak up water well', 'He eats too much fibre and nothing else', 'His stomach makes no acid', 'His villi are too tall'], w: 'Soaking up water is the large intestine’s main job. When it’s inflamed, water stays in.' },
  { p: 4, n: 2, s: 'His cousin with celiac disease is coming to dinner.', q: 'Which two foods should Mateo keep off her plate?', o: ['Barley soup', 'Regular soy sauce', 'Rice', 'Potatoes'], w: 'Barley has gluten, and regular soy sauce is brewed with wheat. Rice and potatoes are naturally gluten free.' }] },

{ id: 'fatima', name: 'Fatima', age: 15, face: 2, lab: 'flare', t: 'Cousins and celiac',
  s: 'Fatima’s older sister was just diagnosed with celiac disease. Fatima gets itchy rashes and bloating but has always blamed spicy food.',
  end: 'Fatima has celiac disease too. The sisters now share a shelf, a toaster and a long list of good recipes.',
  q: [
  { p: 3, q: 'Which blood test looks for celiac disease?', o: ['tTG antibodies', 'A1C', 'Calprotectin', 'Blood type'], w: 'tTG antibodies rise when the immune system reacts to gluten. Close relatives have a higher risk, so testing makes sense.' },
  { p: 2, q: 'How soon should she bring this up with a doctor?', o: ['Book a visit, because lasting symptoms plus family history matter', 'Never, since rashes aren’t gut signs', 'Only if she faints', 'Call 911 tonight'], w: 'It isn’t an emergency, but it is a clue. Celiac disease can show up on skin as an itchy, blistering rash.' },
  { p: 4, n: 3, c: [['tTG test', 'Positive'], ['Biopsy', 'Flattened villi']], q: 'Which three grains does she need to avoid?', o: ['Wheat', 'Barley', 'Rye', 'Quinoa'], w: 'Wheat, barley and rye all contain gluten, and so do spelt and kamut, which are kinds of wheat. Quinoa doesn’t.' },
  { p: 1, s: 'Her uncle has ulcerative colitis and asks if it’s the same thing.', q: 'What’s the difference?', o: ['Colitis affects the large intestine, and celiac disease the small intestine', 'They’re two names for one disease', 'Colitis is caused by gluten', 'Celiac disease only affects the rectum'], w: 'Different places, different triggers. Colitis is a kind of inflammatory bowel disease and isn’t set off by gluten.' },
  { p: 'digest/3', q: 'After a year with no gluten, what should happen in her small intestine?', o: ['Villi grow back and absorb more', 'Villi vanish for good', 'It turns into large intestine', 'Nothing changes'], w: 'With gluten gone, the lining can heal. That’s why sticking to the diet matters even when she feels well.' }] },

/* ================= CELLS: when cells stop listening ================= */
{ id: 'elena', name: 'Elena', age: 17, face: 45, lab: 'cells', t: 'A lump in the neck',
  s: 'Elena found a lump on the side of her neck. It’s been there five weeks. It’s firm, it isn’t sore and she has been sweating at night.',
  end: 'Elena had Hodgkin lymphoma, one of the more common cancers in teens and also one of the most treatable. Getting checked at five weeks helped.',
  q: [
  { p: 3, c: [['Lump', 'Firm, 5 weeks'], ['Other signs', 'Night sweats']], q: 'Most neck lumps are harmless. Which details mean she should get this one checked soon?', o: ['It hasn’t gone away and she has night sweats', 'It’s on the left side', 'She found it herself', 'She’s young'], w: 'Lumps from a cold usually shrink within a few weeks. One that stays or grows, or comes with night sweats or weight loss, needs a doctor.' },
  { p: 3, q: 'Only one test can say for sure if it’s cancer. Which?', o: ['Looking at a sample of its cells', 'Pressing on it', 'Measuring her height', 'Checking her pulse'], w: 'A biopsy takes a small sample to view under a microscope. Touch and scans give clues, but cells give the answer.' },
  { p: 1, q: 'What went wrong in the first cell that started it?', o: ['Damaged genes let it keep dividing past the checkpoints', 'It got too cold', 'It ate too much sugar', 'It caught cancer from another person'], w: 'Normal cells stop for repair or self-destruct. A cancer cell ignores those signals. You can’t catch cancer from someone.' },
  { p: 2, q: 'Why can a lump seem to show up all of a sudden?', o: ['Doubling is slow to notice at first, then grows huge', 'Cancer cells arrive all at once', 'Cells never divide until age 17', 'Lumps form overnight'], w: 'Twenty doublings make about a million cells, still tiny. Ten more make about a billion, a lump you can feel.' },
  { p: 4, s: 'Her team recommends chemotherapy.', q: 'Why does chemo often cause hair loss?', o: ['It hits all fast-dividing cells, including hair roots', 'It’s poured on the head', 'Hair is made of cancer cells', 'It doesn’t, that’s a myth'], w: 'Chemo travels through the blood and targets cells that divide quickly. Hair usually grows back after treatment.' }] },

{ id: 'daniel', name: 'Daniel', age: 16, face: 71, lab: 'cells', t: 'Mom’s results came back',
  s: 'Daniel’s mom has breast cancer. She’s having surgery, then radiation. Daniel has a hundred questions and doesn’t want to upset her.',
  end: 'Daniel’s mom was glad he asked. They found a support group for teens with a sick parent.',
  q: [
  { p: 4, q: 'What’s the point of having surgery and then radiation?', o: ['Surgery removes the tumour, and radiation targets cells left nearby', 'They do the same thing twice', 'Radiation puts the tumour back', 'Surgery is only for looks'], w: 'Different tools reach different cells. Combining them lowers the chance that any are left behind.' },
  { p: 3, c: [['Pathology', 'Malignant, no spread to lymph nodes']], q: 'What does malignant mean?', o: ['The cells can grow into nearby tissue and spread', 'The lump is harmless', 'It’s an infection', 'It can’t be treated'], w: 'Malignant means cancer. Finding no spread to the lymph nodes is good news.' },
  { p: 1, q: 'Daniel asks if stress caused it. What’s the best answer?', o: ['Cancer starts with gene damage that builds up, often by chance', 'Yes, stress alone causes breast cancer', 'It was something Daniel did', 'It was one bad meal'], w: 'Age, chance, inherited genes and exposures all play a part. It’s nobody’s fault.' },
  { p: 2, s: 'The tumour was found on a routine mammogram, before she could feel it.', q: 'Why does finding it early help?', o: ['Fewer doublings mean a smaller tumour that’s less likely to have spread', 'Small tumours are never cancer', 'Early tumours vanish on their own', 'It doesn’t help'], w: 'Every doubling is a chance for cells to change and travel. Smaller usually means simpler to treat.' },
  { p: 'shield/4', q: 'In Ontario, from what age can someone at average risk get a mammogram through the screening program?', o: ['40', '18', '25', '80'], w: 'The Ontario Breast Screening Program covers ages 40 to 74, usually every two years. Family history can change that, so Daniel’s sister should ask.' }] },

{ id: 'yusuf', name: 'Yusuf', age: 14, face: 42, lab: 'cells', t: 'The science fair skeptic',
  s: 'Yusuf’s science fair project is called “Why doesn’t everyone get cancer?” His body has trillions of cells, and they copy their DNA all the time.',
  end: 'Yusuf’s answer won second place: your body stops nearly every mistake, and good habits mean fewer mistakes to stop.',
  q: [
  { p: 1, q: 'A cell has one small break in its DNA. What usually happens?', o: ['It pauses and repairs the break', 'It becomes cancer right away', 'It leaves the body', 'It splits into four'], w: 'Repair happens all day long. Cancer usually needs several changes that slip past repair.' },
  { p: 1, q: 'And if the damage is too big to fix?', o: ['The cell self-destructs', 'The cell grows forever', 'The cell turns into a germ', 'The body ignores it'], w: 'Self-destruction, called apoptosis, protects the rest of you. The immune system also clears out odd cells.' },
  { p: 2, c: [['Starting point', '1 cell'], ['After 10 doublings', '1,024 cells']], q: 'About how many cells are there after 20 doublings?', o: ['1 million', '2,000', '20,000', '1 trillion'], w: '1,024 times 1,024 is just over a million. That clump is still only about a millimetre wide.' },
  { p: 3, s: 'A judge asks if every tumour is cancer.', q: 'What should Yusuf say?', o: ['No. Benign tumours stay put and don’t spread', 'Yes, always', 'Only if it’s painful', 'Only if it’s small'], w: 'Benign tumours can still need care if they press on something, but they don’t invade or travel.' },
  { p: 'shield/2', q: 'Which exposure adds the most mistakes for the body to fix?', o: ['Tobacco smoke', 'Cell phones', 'Deodorant', 'Microwaved food'], w: 'Smoking is a leading cause of cancer and is tied to many types. The other three have no proven link.' },
  { p: 4, s: 'The last question from the judges is a tough one.', q: 'Why isn’t there one cure for all cancers?', o: ['Cancer is many diseases, so treatment depends on the type and stage', 'Doctors haven’t started looking', 'All cancers already get the same pill', 'Only surgery ever works'], w: 'Some cancers need surgery, others need radiation, chemotherapy, immunotherapy or a mix. The plan is matched to the cells.' }] },

/* ================= CELLS: build a shield ================= */
{ id: 'finn', name: 'Finn', age: 16, face: 29, lab: 'shield', t: 'Lifeguard summer',
  s: 'Finn just got a summer job as a lifeguard. He burns easily and figures a base tan will protect him.',
  end: 'Finn worked all summer under an umbrella in a long-sleeved shirt and didn’t burn once.',
  q: [
  { p: 1, q: 'What does a tan really show?', o: ['Skin cells have already been damaged by UV', 'Skin is healthy', 'Built-in SPF 50', 'Vitamin D overload'], w: 'A tan is the skin’s response to injury. It gives very little protection.' },
  { p: 1, c: [['UV index today', '8, very high']], q: 'Which plan blocks the most UV?', o: ['Umbrella, hat, long sleeves and sunscreen together', 'Sunscreen once in the morning', 'Sunglasses only', 'Baby oil'], w: 'Each layer blocks part of the UV, and together they block most of it. Sunscreen needs another coat every two hours and after swimming.' },
  { p: 2, s: 'His co-worker says sunscreen is worse for you than the sun.', q: 'What does the evidence say?', o: ['UV is a proven cause of skin cancer, and sunscreen lowers exposure', 'Sunscreen causes most skin cancer', 'UV is harmless in Canada', 'Both are equally risky'], w: 'UV from the sun and tanning beds is a known cause of cancer. Use SPF 30 or higher on skin you can’t cover.' },
  { p: 4, s: 'Finn asks if there’s a routine scan to screen healthy people for skin cancer.', q: 'What’s the practical answer?', o: ['No, but get any new or changing spot checked', 'Yes, a yearly CT scan', 'Yes, a stool test', 'A mammogram covers it'], w: 'Know your skin. A mole that changes in size, shape or colour, or bleeds, should be seen.' },
  { p: 'cells/1', q: 'What does UV do inside a skin cell?', o: ['Breaks DNA, so checkpoints have more to catch', 'Feeds it', 'Turns it into bone', 'Only warms it'], w: 'Each burn adds DNA damage. Most is repaired, but the odds of a mistake slipping through go up.' },
  { p: 3, s: 'At his check-up, the nurse sees that Finn missed the HPV vaccine at school.', q: 'Is 16 too late?', o: ['No, he can still get it, and one dose is usually recommended from 9 to 20', 'Yes, it only works at 12', 'Boys don’t need it', 'He should wait until he’s 40'], w: 'Canada’s vaccine advisers recommend one dose from ages 9 to 20. It protects him and makes it harder for HPV to spread.' }] },

{ id: 'amara', name: 'Amara', age: 13, face: 91, lab: 'shield', t: 'The grade 7 vaccine form',
  s: 'A consent form for the HPV vaccine came home from school. Amara’s mom asks why a 13-year-old needs a vaccine for cervical cancer.',
  end: 'Amara got the vaccine, and so did her twin brother. Her mom booked her own overdue screening the same week.',
  q: [
  { p: 3, q: 'Why give it so young?', o: ['It works best before anyone is exposed to the virus', 'It only works on children', 'Cervical cancer is common at 13', 'School needs it for marks'], w: 'A vaccine trains the body ahead of time. Without vaccination, about 3 in 4 people get HPV at some point.' },
  { p: 3, s: 'Her brother says he doesn’t need it.', q: 'What’s the best reply?', o: ['HPV causes cancers in men too, and his vaccine helps protect others', 'He’s right, it’s only for girls', 'Boys can’t catch HPV', 'Only one twin needs it'], w: 'HPV can cause throat, anal and penile cancers. The more people are vaccinated, the harder it is for the virus to travel.' },
  { p: 4, c: [['Mom', 'Age 41, last test 8 years ago']], q: 'What is Amara’s mom due for?', o: ['A cervical screening test, which looks for HPV', 'A stool test', 'A lung scan', 'Nothing until 65'], w: 'In Ontario, cervical screening starts at 25 and is usually every five years. At 41 she can also choose to have mammograms.' },
  { p: 2, q: 'Mom asks what else lowers cancer risk for the family.', n: 3, o: ['Not smoking', 'Being active', 'Sun protection', 'Avoiding all cell phones'], w: 'The first three are backed by strong evidence. About 4 in 10 cancer cases can be prevented.' },
  { p: 'cells/1', q: 'How can a virus lead to cancer at all?', o: ['Some HPV types switch off the cell’s checkpoints', 'It eats cells whole', 'It turns blood blue', 'It can’t'], w: 'High-risk HPV blocks proteins that normally stop damaged cells. The body usually clears the virus, but if it stays for years, cancer can grow.' },
  { p: 1, s: 'On the way home it’s sunny, and the UV index is 6.', q: 'Amara says her dark skin means she can skip sun protection. What’s true?', o: ['Melanin helps, but any skin can be damaged, so she should still cover up', 'Dark skin blocks all UV', 'UV 6 is too low to matter', 'Only beaches have UV'], w: 'More melanin lowers the risk but doesn’t remove it. From a UV index of 3, a hat, shade and sunscreen make sense for everyone.' }] },

{ id: 'devon', name: 'Devon', age: 18, face: 12, lab: 'shield', t: 'Grandma’s family tree',
  s: 'Devon’s dad had colon cancer at 48. His grandmother had it too. Devon wonders whether he’s next.',
  end: 'Devon’s family now shares its health history. His aunt got checked at 41 and had a precancerous growth removed.',
  q: [
  { p: 4, q: 'What does the at-home FIT kit look for?', o: ['Tiny amounts of blood in poop', 'Sugar in urine', 'HPV', 'A fever'], w: 'FIT finds blood you can’t see. Ontario offers it every two years to people at average risk, from age 45.' },
  { p: 4, c: [['Dad', 'Colon cancer at 48'], ['Aunt', 'Dad’s sister, 41']], q: 'Is FIT the right test for his aunt?', o: ['No. With a brother who had it, she should ask about a colonoscopy', 'Yes, everyone gets the same test', 'She needs a mammogram instead', 'She should wait until 74'], w: 'A parent, sibling or child with colon cancer means increased risk. In Ontario that means a colonoscopy from 40, or 10 years before the relative’s age at diagnosis, whichever is earlier.' },
  { p: 2, n: 3, q: 'Which three can Devon do now to lower his own risk?', o: ['Stay smoke free', 'Eat more fibre and less processed meat', 'Be active', 'Take antibiotics every month'], w: 'Family history isn’t destiny. These habits lower the odds of colon cancer for everyone.' },
  { p: 'cells/2', q: 'Colon cancer often starts as a small growth called a polyp. Why does removing polyps help?', o: ['It stops the doubling before it becomes cancer', 'Polyps are always cancer', 'It cleans the stomach', 'It makes screening unnecessary for life'], w: 'A polyp can take years to turn into cancer. Taking it out ends the count early.' },
  { p: 1, s: 'Devon’s cousin says it’s all genes, so there’s no point in sunscreen either.', q: 'What’s the best response?', o: ['Genes matter for some risks, but UV damage is one you can block', 'True, nothing helps', 'Sunscreen changes your genes', 'Only fair skin can get skin cancer'], w: 'People of every skin tone can get skin cancer. At a UV index of 3 or more, cover up.' },
  { p: 3, s: 'At the same visit Devon asks about vaccines he missed.', q: 'Which vaccine prevents several kinds of cancer?', o: ['The HPV vaccine', 'The tetanus shot', 'The flu shot', 'There isn’t one'], w: 'HPV causes nearly all cervical cancers and many throat and anal cancers. When most people are vaccinated, the virus struggles to find anyone to infect.' }] },

/* ================= DAILY LIFE: crack the label ================= */
{ id: 'sam', name: 'Sam', age: 15, face: 5, lab: 'label', t: 'The “healthy” granola bar',
  s: 'Sam grabs the same granola bar every day because the wrapper says “made with real fruit” and shows a mountain.',
  end: 'Sam still likes the bar. He just buys a different one on school days and treats this one like a cookie.',
  q: [
  { p: 1, c: [['Per 1 bar', 'Sugars 14 g, 14% DV'], ['Fibre', '1 g, 4% DV']], q: 'Using the 5 and 15 rule, how much fibre does it have?', o: ['A little', 'A lot', 'Exactly enough for a day', 'None listed'], w: '5% or less is a little, 15% or more is a lot. At 4%, fibre is low, whatever the wrapper says.' },
  { p: 2, c: [['Bar B', 'Sugars 6 g, 6% DV'], ['Fibre B', '4 g, 14% DV']], q: 'Both bars are the same size. Why is Bar B the better everyday pick?', o: ['Less sugar and more fibre in the same amount', 'It has a nicer wrapper', 'It has more sugar', 'It has fewer letters on the label'], w: 'Same serving size makes it a fair comparison. Then check the nutrients that matter to you.' },
  { p: 3, q: 'About how many sugar cubes is 14 g?', o: ['3½', '1', '7', '14'], w: 'One cube is about 4 g, and 14 divided by 4 is 3.5.' },
  { p: 1, n: 3, q: 'Which three words in an ingredient list are sugars?', o: ['Fructose', 'Honey', 'Rice syrup', 'Oats'], w: 'Sugar goes by many names. In Canada they’re grouped in brackets after the word “Sugars”.' },
  { p: 4, s: 'He starts reading every label and finds that his instant soup has 1,500 mg of sodium.', q: 'How much of the 2,300 mg daily limit is that?', o: ['About two thirds', 'About a tenth', 'Exactly half', 'More than the whole limit'], w: '1,500 divided by 2,300 is about 65%. One bowl leaves 800 mg for the rest of the day.' }] },

{ id: 'nadia', name: 'Nadia', age: 16, face: 13, lab: 'label', t: 'Three drinks a day',
  s: 'Nadia has an iced coffee before school, a sports drink at lunch and pop with dinner. She has headaches and can’t work out why she crashes at 3 p.m.',
  end: 'Nadia kept the iced coffee, made it smaller and switched the rest to water. The 3 p.m. crash faded.',
  q: [
  { p: 3, c: [['Pop, 355 mL', '39 g sugar']], q: 'How many cubes are in one can of pop?', o: ['About 10', 'About 3', 'About 20', 'About 1'], w: '39 g divided by 4 g per cube is almost 10.' },
  { p: 1, c: [['Sports drink bottle', '2 servings'], ['Per serving', '17 g sugar']], q: 'She drinks the whole bottle. How much sugar is that?', o: ['34 g', '17 g', '8.5 g', '2 g'], w: 'Always check the serving size first. Two servings means doubling every number.' },
  { p: 2, q: 'Which swap cuts the most sugar and still quenches thirst?', o: ['Water or sparkling water with fruit', 'A bigger sports drink', 'Fruit punch', 'Pop with ice'], w: 'Canada’s food guide says to make water your drink of choice. Sports drinks are meant for long, hard exercise.' },
  { p: 'reset/1', s: 'She has started a second coffee at 5 p.m. to stay awake for homework.', q: 'What does that do?', o: ['Late caffeine delays sleep, so tomorrow’s crash is worse', 'It improves sleep', 'Coffee has no caffeine after 4', 'It cancels out the sugar'], w: 'Caffeine can hang around for hours. Health Canada suggests teens stay under 2.5 mg per kg of body weight a day.' },
  { p: 4, s: 'Dinner with that pop is usually frozen pizza.', q: 'Half a pizza has about 1,300 mg of sodium. What’s the smartest swap to stay under 2,300 for the day?', o: ['Homemade pizza or a stir-fry with less sauce', 'Adding pickles', 'Extra cheese', 'A second frozen pizza'], w: 'Mixed dishes like pizza are one of the top sources of sodium in Canada. Cooking it yourself lets you choose.' }] },

{ id: 'tyler', name: 'Tyler', age: 17, face: 35, lab: 'label', t: 'Groceries on a budget',
  s: 'Tyler shops for himself and his little brother on Thursdays. He has 40 dollars and 30 minutes, and he wants food that keeps them full.',
  end: 'Beans, frozen vegetables, oats and eggs: Tyler’s cart cost 34 dollars and lasted the week.',
  q: [
  { p: 1, s: 'He spots a black and white magnifying glass on the front of a box.', q: 'What is it telling him?', o: ['The food is high in saturated fat, sugars or sodium', 'The food is organic', 'The food is on sale', 'The box needs to be scanned'], w: 'Canada requires this symbol on many packaged foods. It’s a quick way to compare when you’re in a rush.' },
  { p: 2, c: [['Soup A, 1 cup', '690 mg sodium'], ['Soup B, 1 cup', '360 mg sodium']], q: 'Soup B says “less salt” and costs the same. What percent less sodium does it have?', o: ['About 48% less', 'About 10% less', 'About 90% less', 'It has more'], w: '690 minus 360 is 330, and 330 divided by 690 is about 0.48. Rinsing canned beans lowers sodium too.' },
  { p: 4, q: 'He has used 1,700 mg today. Which dinner keeps him under 2,300?', o: ['Eggs, rice and frozen vegetables, about 350 mg', 'Instant noodles, about 1,500 mg', 'Deli sub, about 1,300 mg', 'Frozen pizza, about 1,300 mg'], w: '1,700 plus 350 is 2,050. The other three all go over.' },
  { p: 3, s: 'His brother begs for a 600 mL bottle of pop.', q: 'It has about 65 g of sugar. How many cubes?', o: ['About 16', 'About 6', 'About 65', 'About 30'], w: '65 divided by 4 is just over 16. Lining up the cubes on the counter makes the point.' },
  { p: 'plate', q: 'How should he split each dinner plate?', o: ['Half vegetables and fruit, a quarter whole grains, a quarter protein', 'Half meat, half bread', 'All grains', 'A third dessert'], w: 'That’s Canada’s food guide plate. Frozen vegetables and canned beans count, and they’re often cheaper.' }] },

/* ================= DAILY LIFE: reset ================= */
{ id: 'jordan', name: 'Jordan', age: 15, face: 8, lab: 'reset', t: 'Five hours of sleep',
  s: 'Jordan gets into bed at 11, scrolls until 1:30 and gets up at 6:45. He’s failing first period and picks fights with his sister.',
  end: 'The phone now charges in the kitchen. Jordan gets eight hours most nights, and his sister has noticed.',
  q: [
  { p: 1, c: [['Asleep', 'about 1:45 a.m.'], ['Alarm', '6:45 a.m.']], q: 'How far is he from the sleep he needs at 15?', o: ['At least 3 hours short', 'Right on target', '1 hour short', '2 hours over'], w: 'He gets 5 hours. Ages 14 to 17 need 8 to 10.' },
  { p: 1, n: 2, q: 'Which two changes would help most?', o: ['Put the phone away before bed', 'Keep the same bedtime every night', 'Have an energy drink at 8 p.m.', 'Sleep until 2 on weekends'], w: 'Light and scrolling hold sleep off, and a steady schedule trains your body clock. Big weekend sleep-ins shift it back.' },
  { p: 3, q: 'Why does he snap at people when he’s tired?', o: ['Short sleep keeps his stress alarm on a hair trigger', 'Tired people have no hormones', 'His sister is always wrong', 'Sleep only affects muscles'], w: 'Without enough sleep, the brain reacts more strongly to small problems and has a harder time calming down.' },
  { p: 2, s: 'He’s too tired for sports, so he sits all day.', q: 'What’s a realistic first step?', o: ['A 20-minute walk after school, then build up', 'A marathon this weekend', 'Nothing until his sleep is perfect', 'Seven gym sessions this week'], w: 'Start small. Moving during the day also makes it easier to fall asleep.' },
  { p: 4, s: 'A month later he sleeps well but still feels empty most days. He has stopped seeing friends.', q: 'What should he do?', o: ['Talk to someone he trusts, a doctor or Kids Help Phone', 'Keep it to himself', 'Sleep more and tell nobody', 'Quit school'], w: 'Low mood that lasts two weeks or more is a health issue, not a weakness. Kids Help Phone is free, day or night: 1-800-668-6868, or text CONNECT to 686868.' }] },

{ id: 'simran', name: 'Simran', age: 17, face: 43, lab: 'reset', t: 'The exam that felt like a heart attack',
  s: 'Five minutes before her chemistry exam, Simran’s heart pounds, her hands tingle and her stomach flips. She’s sure something is terribly wrong.',
  end: 'It was her stress alarm doing its job a little too well. Simran has a two-minute routine now, and she passed chemistry.',
  q: [
  { p: 3, q: 'What’s making her heart pound?', o: ['Adrenaline getting her ready to act', 'Too much oxygen', 'Chemistry itself', 'Low blood pressure'], w: 'The body can’t tell an exam from a bear. Adrenaline speeds up the heart to send blood to muscles.' },
  { p: 3, q: 'Why does her stomach flip?', o: ['Blood shifts away from digestion toward muscles', 'She’s allergic to exams', 'Her stomach is growing', 'Her villi flatten'], w: 'Digesting lunch can wait when the brain thinks there’s danger. That feels like butterflies.' },
  { p: 'breath', q: 'She has two minutes. What can turn the alarm down fastest?', o: ['Slow breathing, with long breaths out', 'Checking her phone', 'Holding her breath as long as she can', 'Another coffee'], w: 'Slow breathing tells the body the danger has passed. Five breaths is a good start.' },
  { p: 4, c: [['This month', '4 sudden attacks, skipping class']], s: 'It has now happened four times, twice for no reason. She has started skipping class.', q: 'Which kind of help fits?', o: ['Book a visit with a doctor or counsellor', 'None, because everyone gets nervous', 'Only a stress ball', 'Call 911 every time she’s nervous'], w: 'When it keeps coming back or stops you from doing things, it’s time for support. Anxiety is common and treatable.' },
  { p: 2, q: 'How could her weekly routine help over time?', o: ['Regular movement lowers stress and helps sleep', 'Exercise makes anxiety permanent', 'Only yoga counts', 'It can’t'], w: 'Aim for 60 minutes a day. It doesn’t have to be a sport.' },
  { p: 1, c: [['Exam weeks', 'About 5 h of sleep']], q: 'She studies until 2 a.m. in exam weeks. What does that do?', o: ['Makes the alarm easier to set off and learning harder to keep', 'Helps her remember more', 'Nothing, if she drinks coffee', 'Cures the attacks'], w: 'Sleep is when the brain files what you studied. At 17 she needs 8 to 10 hours.' }] },

{ id: 'malik', name: 'Malik', age: 13, face: 11, lab: 'reset', t: 'All gaming, no gym',
  s: 'Malik games four hours a night and says he hates sports. His mom worries. Malik says walking to school counts as exercise.',
  end: 'Malik found a climbing gym and a dance game. He still games, for a bit less time, and he sleeps more.',
  q: [
  { p: 2, c: [['Walk to school', '10 min each way'], ['Screens', '4 h a day']], q: 'Does his walk count?', o: ['Yes, a brisk walk counts, but he needs about 40 minutes more', 'No, only sports count', 'Yes, and it’s all he needs', 'Only if he carries weights'], w: 'Two 10-minute walks give 20 minutes. The goal is 60 minutes a day for ages 5 to 17.' },
  { p: 2, n: 2, q: 'Which two would cover muscle and bone strengthening?', o: ['Climbing', 'Jumping and dancing', 'Slow stretching on the couch', 'Riding in a car'], w: 'Muscles and bones get stronger when they push against weight or impact. Aim for at least 3 days a week.' },
  { p: 'day', q: 'What’s the guideline for screen time for fun?', o: ['No more than 2 hours a day', 'No more than 6 hours a day', 'None at all', 'There isn’t one'], w: 'He’s at four. Trading even one hour helps with both movement and sleep.' },
  { p: 1, s: 'He games until 11:30 and gets up at 7.', q: 'He’s 13. How much sleep does he need?', o: ['9 to 11 hours', '5 to 6 hours', '7 hours exactly', '12 to 14 hours'], w: 'Ages 5 to 13 need 9 to 11 hours, more than older teens. He’s getting about 7.' },
  { p: 4, s: 'Someone online has been threatening him in game chat, and he’s scared to go to school.', q: 'What’s the right level of help?', o: ['Tell a trusted adult now, save the messages and report it', 'Ignore it and keep playing', 'Threaten them back', 'Take five breaths and forget it'], w: 'Breathing helps in the moment, but threats need an adult. If he’s ever in danger right now, call 911.' },
  { p: 3, q: 'Just hearing a game notification makes his heart race. What’s happening?', o: ['His stress alarm has learned to go off at that sound', 'His heart is broken', 'His headphones are too heavy', 'His blood sugar is too high'], w: 'The brain links the sound with the threats, and adrenaline follows. It settles as the threat is dealt with.' }] },

/* ================= MIXED ================= */
{ id: 'mrchen', name: 'Mr. Chen', age: 52, face: 90, wing: 'ideas', t: 'The check-up he kept skipping',
  s: 'Mr. Chen teaches grade 10 science. He hasn’t had a check-up in nine years. His class dares him to go, and he brings the results back as a lesson.',
  end: 'Six results, one connected body. Mr. Chen’s class made him sign a walking contract.',
  q: [
  { p: 'pressure/2', c: [['Blood pressure', '144/92 average']], q: 'First result. What does his blood pressure average show?', o: ['High', 'Normal', 'Low', 'Fine for a teacher'], w: 'It’s above 130/80, so it needs a plan, even though he feels fine.' },
  { p: 'type/2', c: [['A1C', '6.3%']], q: 'Second result. What does his A1C show?', o: ['Prediabetes', 'Diabetes', 'Low blood sugar', 'No concern'], w: '6.0% to 6.4% is prediabetes. It’s a good time to act.' },
  { p: 'shield/4', q: 'He’s 52 with no family history. Which cancer screening kit can he do at home?', o: ['A FIT kit every two years', 'A mammogram', 'A cervical test', 'A home X-ray'], w: 'In Ontario, FIT is offered from 45 to 74 for people at average risk.' },
  { p: 'label/4', c: [['Lunch', 'Instant noodles daily']], q: 'Which one change to lunch helps his blood pressure most?', o: ['Swap instant noodles for leftovers from home', 'Add soy sauce', 'Skip lunch and double dinner', 'Drink the broth faster'], w: 'One pack can use up more than half the daily sodium limit.' },
  { p: 'reset/2', q: 'He sits all day. What helps blood pressure and blood sugar at once?', o: ['Regular brisk walks', 'Longer naps at noon', 'A softer chair', 'Standing still'], w: 'Moving relaxes blood vessels and helps muscles take in sugar.' },
  { p: 'artery', q: 'Why do doctors treat all these numbers together?', o: ['Each one speeds up plaque, and together they add up', 'They’re all the same number', 'Only one matters', 'It saves paper'], w: 'High pressure, high sugar and smoking all damage artery walls. Lowering several risks protects the heart far more than one alone.' }] },

{ id: 'leila', name: 'Leila', age: 16, face: 62, wing: 'ideas', t: 'Collapse at the track meet',
  s: 'Leila sees a runner from another school sit down hard on the grass. She’s pale, sweaty and not making sense. A bracelet on her wrist says “Type 1 diabetes, asthma”.',
  end: 'Leila worked through the clues in order and got help fast. The runner sent her a thank-you video.',
  q: [
  { p: 'balance/4', q: 'Which problem fits pale, sweaty and confused best?', o: ['Low blood sugar', 'High blood sugar', 'A sunburn', 'Celiac disease'], w: 'Lows come on fast, especially after hard exercise. Highs usually build over hours with thirst.' },
  { p: 'airway/2', c: [['Breathing', 'Quiet, no wheeze'], ['Speech', 'Full words, mixed up']], q: 'How can Leila tell it probably isn’t an asthma attack?', o: ['She isn’t wheezing or fighting for air', 'She’s wearing running shoes', 'Asthma never happens outside', 'She’s sitting down'], w: 'Narrow airways cause wheezing, coughing and hard breathing. Here breathing is easy, and thinking is the problem.' },
  { p: 'balance/3', q: 'The runner is awake and can swallow. What helps?', o: ['Juice or glucose tablets, about 15 g of sugar', 'Her insulin pen', 'A protein bar only', 'Her inhaler'], w: 'Fast sugar first. Insulin would push her even lower.' },
  { p: 'plan/4', s: 'Someone else grabs an inhaler from the bag, just in case.', q: 'When would a reliever inhaler be the right move?', o: ['If she were wheezing or struggling to breathe', 'Whenever someone faints', 'For any bracelet', 'For low blood sugar'], w: 'Match the tool to the problem. A reliever opens airways but doesn’t raise blood sugar.' },
  { p: 'balance/3', c: [['5 minutes later', 'Can’t be woken']], q: 'She stops responding. What now?', o: ['Call 911, turn her on her side, give glucagon if there’s a kit', 'Pour in more juice', 'Give insulin', 'Wait 15 more minutes'], w: 'Never put food or drink in the mouth of someone who can’t swallow.' },
  { p: 'pump/2', s: 'The paramedic measures a fast pulse.', q: 'Besides the race, why is her heart going fast?', o: ['The low set off adrenaline, which speeds up the heart', 'Glucose tablets speed it up', 'Hearts always race on grass', 'Her blood has stopped'], w: 'Adrenaline is the body’s alarm for low sugar. It causes the sweat, the shaking and the racing heart.' }] },

{ id: 'alex', name: 'Alex', age: 17, face: 81, wing: 'ideas', t: 'Always tired',
  s: 'Alex has been exhausted for two months. Friends have all kinds of theories: anemia, diabetes, screens, depression. Work through them one at a time.',
  end: 'Two things were going on: untreated celiac disease and far too little sleep. Good detectives don’t stop at the first clue.',
  q: [
  { p: 'reset/1', c: [['Sleep', '6 h a night']], q: 'Start with the simplest clue. Is 6 hours enough at 17?', o: ['No, it should be 8 to 10', 'Yes, it’s plenty', 'It’s too much', 'Sleep doesn’t matter at 17'], w: 'Short sleep alone can cause tiredness. But don’t stop looking yet.' },
  { p: 'type/2', c: [['A1C', '5.3%']], q: 'Diabetes can cause tiredness. What does this A1C say?', o: ['Not in the prediabetes or diabetes range', 'Prediabetes', 'Diabetes', 'It’s impossible to read'], w: 'Under 5.5% is no cause for concern. Cross diabetes off the list.' },
  { p: 'digest/3', c: [['Iron', 'Low'], ['Belly', 'Bloated after meals']], q: 'Iron is low, though Alex eats well. What could stop iron from getting in?', o: ['Flattened villi in the small intestine', 'Tall, healthy villi', 'Strong lungs', 'Too much sleep'], w: 'If food is fine but levels are low, look at absorbing. Heavy periods or bleeding are other common causes a doctor will ask about.' },
  { p: 'flare/3', q: 'Which test comes next?', o: ['A tTG blood test, while still eating gluten', 'A mammogram', 'A peak flow test', 'No test, just quit bread'], w: 'tTG screens for celiac disease. It only works if gluten is still in the diet.' },
  { p: 'pump/2', q: 'Why does low iron make climbing stairs so hard?', o: ['Blood carries less oxygen, so the heart has to work harder', 'Iron makes legs heavy', 'Lungs need iron to inflate', 'It doesn’t'], w: 'Iron is part of what carries oxygen in red blood cells. With less of it, the heart pumps faster to make up the gap.' },
  { p: 'reset/4', s: 'Alex also admits to feeling hopeless some days.', q: 'What should the doctor hear about that?', o: ['All of it, because mood is part of health', 'Nothing, since the gut explains everything', 'Only if it lasts a year', 'It’s too personal'], w: 'More than one thing can be true. If you ever think about hurting yourself, call or text 9-8-8 at any time.' }] },

{ id: 'family', name: 'The Okafors', age: '4 to 74', face: 32, wing: 'ideas', t: 'One family, five questions',
  s: 'Your community health day starts at the Okafor family’s table. Everyone has one question, and you have the whole Experiment Zone behind you.',
  end: 'You just used all six body labs in one sitting. That’s how real clinics feel by lunchtime.',
  q: [
  { p: 'plan/3', c: [['Tobi, 9', 'Asthma, coughs at night']], q: 'Tobi has needed his reliever every night this week. Which zone is that?', o: ['Yellow', 'Green', 'Red', 'No zone'], w: 'Night coughing and extra reliever use mean his asthma is slipping. Follow the yellow part of his plan.' },
  { p: 'shield/3', c: [['Ada, 12', 'HPV form from school']], q: 'Ada asks why she’d get a vaccine for something she doesn’t have.', o: ['It works best before you ever meet the virus', 'It treats cancer', 'It’s only for adults', 'It replaces screening forever'], w: 'She’ll still have cervical screening from 25, since no vaccine covers every type.' },
  { p: 'pressure/3', c: [['Mr. Okafor, 47', '136/86 average']], q: 'He wants to try habits before medication. What’s the strongest mix?', o: ['Less salt, more movement, better sleep and a follow-up date', 'One salad', 'Less water', 'Stopping all check-ups'], w: 'Combined habits can make a real dent. The follow-up shows whether it’s enough.' },
  { p: 'type/4', c: [['Grandma, 74', 'Type 2, tingling feet']], q: 'Grandma’s feet tingle. Which check matters most?', o: ['A foot check for nerve damage and sores', 'A hearing test', 'A breath test', 'A UV check'], w: 'High sugar can dull the nerves in the feet, so a small cut may go unnoticed. Feet should be looked at often.' },
  { p: 'flare/2', c: [['Mrs. Okafor, 44', 'Blood in stool, 2 weeks']], q: 'Mrs. Okafor thinks it’s too embarrassing to mention. What do you tell her?', o: ['See a doctor soon, because blood that keeps showing up needs a look', 'Eat less red meat and forget it', 'It’s normal at 44', 'Wait for the next health day'], w: 'It’s often something minor, but it can be colitis or cancer. Early answers are better answers. With symptoms, she needs a doctor, not a screening kit.' },
  { p: 'digest/4', q: 'The four-year-old is constipated and wants to know why poop gets hard.', o: ['It waited too long and the gut soaked up its water', 'It got cold', 'It’s made of rocks', 'He ate too much fruit'], w: 'Fruit, vegetables, water and running around get things moving.' }] }
];
