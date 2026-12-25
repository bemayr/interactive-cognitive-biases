/*
  One bias per line:  Name | Wikipedia page (blank if same as name) | setting | what it is | example
  Lines starting with # open a question, lines starting with > open a group.
  Settings: m money, w work, p other people, s yourself, r remembering, b news & numbers
  Order runs clockwise from the top of the wheel.
*/
window.BIAS_TEXT = `
# info | Too much information
> We notice things that are already primed in memory or repeated often
Availability heuristic||b|If examples come to mind easily, we assume the thing is common.|After a week of plane crash coverage, driving feels like the safer choice. It isn't.
Attentional bias||s|What is on our mind decides what we see.|You're worried about your health, and suddenly every article seems to be about illness.
Illusory truth effect||b|Hear something often enough and it starts to sound true.|You've "always known" we use ten percent of our brain. You've only always heard it.
Mere-exposure effect||m|We grow to like things simply because we keep running into them.|The song you hated in June is somehow your favourite by August.
Context effect||m|Surroundings change how we judge the thing itself.|The same wine tastes better in a restaurant with heavy cutlery.
Cue-dependent forgetting||r|A memory can be intact but out of reach until the right cue turns up.|You walk back to the kitchen and instantly remember why you had left it.
Mood-congruent memory bias|Mood_congruence|r|We most easily recall things that match how we feel right now.|On a bad day, every other bad day comes back too.
Frequency illusion||b|Once you've noticed something, you see it everywhere.|You decide on a red Volvo and the streets fill up with red Volvos.
Baader-Meinhof phenomenon|Frequency_illusion|b|The popular name for the frequency illusion: newly learned things seem to pop up at once.|You learn a new word on Monday and meet it three times by Friday.
Empathy gap||s|In one state of mind, we can't properly imagine ourselves in another.|Fed and rested, you plan a strict diet for the hungry, tired person you'll be at nine.
Omission bias||p|Harm done by acting feels worse than equal harm done by not acting.|A parent fears the rare side effect of a vaccine more than the likelier disease.
Base rate fallacy||b|We fixate on the specific case and forget how common the thing is overall.|A positive test for a very rare disease is, more often than not, a false alarm.
> Bizarre, funny or striking things stick out more than ordinary ones
Bizarreness effect||r|Strange material is remembered better than ordinary material.|Of all the slides you saw today, you'll recall the one with the llama.
Humor effect|List_of_cognitive_biases|r|Funny things are easier to remember than things that aren't.|You remember the joke from the ad, though maybe not what it was selling.
Von Restorff effect||r|The one item that differs from the rest is the one that sticks.|One line in a contract is highlighted. Guess which one you'll remember.
Picture superiority effect||r|Pictures are remembered better than words.|You know the face and the haircut, but not the name.
Self-relevance effect|Self-reference_effect|r|We remember information better when it has to do with us.|You forget most birthdays, except the ones close to your own.
Negativity bias||s|Bad things weigh more than equally large good things.|Nine compliments and one criticism. You lie awake over the one.
> We notice when something has changed
Anchoring|Anchoring_(cognitive_bias)|m|The first number we hear pulls every later estimate towards it.|"Was 299, now 149" feels cheap. You have no idea what it should cost.
Conservatism|Conservatism_(belief_revision)|b|We update our beliefs in the right direction, but not nearly far enough.|Three bad quarters in a row, and the forecast gets trimmed by one percent.
Contrast effect||m|Things look different depending on what they stand next to.|After viewing two awful flats, the mediocre third one seems lovely.
Distinction bias||m|Side by side, small differences look bigger than they'll ever feel.|In the shop one TV was clearly better. At home you'd never have known.
Focusing effect|Anchoring_(cognitive_bias)#Focusing_effect|s|We give too much weight to one aspect and forget all the rest.|You'd be happier in a sunny city, you think, forgetting that you'd still have your job.
Framing effect|Framing_effect_(psychology)|m|The same facts lead to different choices depending on the wording.|"90% fat-free" sells. "10% fat" doesn't.
Money illusion||m|We think in the number on the note, not in what it buys.|A 3% raise with 5% inflation feels like a raise.
Weber-Fechner law|Weber–Fechner_law|b|We perceive differences relative to the starting size, not in absolute terms.|You cross town to save 10 on a 20 lamp, but not to save 10 on a 900 laptop.
> We are drawn to details that confirm what we already believe
Confirmation bias||b|We look for, notice and remember what supports the view we already hold.|You google "is coffee good for you" and stop reading once it is.
Congruence bias||w|We test our own theory directly and never test the alternatives.|You restart the router and the internet returns. Would it have come back anyway?
Post-purchase rationalization|Choice-supportive_bias|m|After buying, we find reasons why it was a good buy.|The coat was expensive, but think of the cost per wear.
Choice-supportive bias||s|We remember our past choices as better than they were.|The university you picked was the right one. You barely recall why you hesitated.
Selective perception||p|Expectations filter what we perceive in the first place.|Two sets of fans watch the same match and see two different referees.
Observer-expectancy effect||w|What a researcher expects can leak out and change how the subjects behave.|A teacher who's told that certain pupils are gifted treats them so, and they tend to do slightly better.
Experimenter's bias|Observer-expectancy_effect|w|People running a test tend to trust results that fit and doubt those that don't.|The A/B test you lost gets run again. The one you won doesn't.
Observer effect|Hawthorne_effect|w|People behave differently when they know they're being watched.|Everyone drives beautifully next to a police car.
Expectation bias|Observer-expectancy_effect|w|Results that fit our expectations get waved through, others get checked twice.|The figure looks about right, so nobody opens the formula.
Ostrich effect||m|We avoid information that might be unpleasant.|You check your portfolio when markets rise, and find other things to do when they fall.
Subjective validation||s|A statement seems true because it means something to us personally.|The horoscope mentions "a difficult conversation", and you know exactly which one.
Continued influence effect|Misinformation|b|Wrong information keeps shaping our thinking even after it's been corrected.|The rumour was denied, and you still feel a bit odd about that restaurant.
Semmelweis reflex||w|New evidence is rejected on reflex because it contradicts the established view.|Doctors were told to wash their hands in 1847. Many were offended.
> We notice flaws in others more easily than in ourselves
Bias blind spot||s|We see biases in other people and believe we're less affected.|Reading this wheel, you've mostly been thinking of someone else.
Naïve cynicism||p|We expect others to be more self-serving than they are.|He offered to help you move. What does he want?
Naïve realism|Naïve_realism_(psychology)|p|We think we see the world as it is, so whoever disagrees must be misinformed.|If they'd only read up on it, they'd obviously agree with you.
# meaning | Not enough meaning
> We find stories and patterns even in sparse data
Confabulation||r|The mind fills memory gaps with invented detail, without any intent to deceive.|You explain precisely why you chose it. The reason was made up a second ago.
Clustering illusion||b|Random data contains clumps, and we take the clumps for patterns.|Londoners saw targeted districts in where the V-1 bombs fell. It was chance.
Insensitivity to sample size||b|We forget that small samples swing wildly.|The best schools are often small. So are the worst.
Neglect of probability||b|When something feels strongly good or bad, we ignore how likely it is.|The jackpot doubles, the odds are absurd as ever, and you buy a ticket.
Anecdotal fallacy|Anecdotal_evidence|b|One vivid story beats a stack of statistics.|Your grandfather smoked daily and lived to 94.
Illusion of validity||w|A coherent story makes us overconfident in our predictions.|The interview went so well that you never looked at the work sample.
Masked-man fallacy||b|Knowing something by one name doesn't mean we recognise it under another.|"I know my father. I don't know the masked man. So he isn't my father."
Recency illusion||b|We believe something is new because we only just noticed it.|"People have started using literally wrongly." They have since the 1700s.
Gambler's fallacy||m|We expect chance to even itself out soon.|Five times red in a row, so black must be due. The wheel doesn't know that.
Hot-hand fallacy|Hot_hand|m|We expect a winning streak to continue. In some sports there's a small true effect, at roulette there's none.|You've won three rounds, so you raise the stakes.
Illusory correlation||b|We see a connection between things that aren't connected.|It always rains when you've washed the car. You don't count the dry days.
Pareidolia||b|We see faces and figures in random shapes.|The power socket looks shocked.
Anthropomorphism||p|We give human feelings and intentions to things that have none.|The printer senses that you're in a hurry.
> We fill in gaps from stereotypes, generalities and past experience
Group attribution error||p|We take one member as typical of the group, or a group's decision as every member's opinion.|One rude tourist, and you have a theory about the whole country.
Ultimate attribution error||p|Bad acts by outsiders show their character. Bad acts by our own were circumstances.|Their player is dirty. Ours was provoked.
Stereotyping|Stereotype|p|We expect traits from someone because of the group they belong to.|You ask the only woman in the meeting to take the notes.
Essentialism||p|We believe categories have a fixed inner nature that explains everything.|"He's just not a maths person."
Functional fixedness||w|We only see the use an object was made for.|You hunt for a screwdriver for ten minutes with a coin in your pocket.
Moral credential effect|Self-licensing|s|Having done something good, we feel entitled to do something less good.|You cycled to work, so the weekend flight is fine.
Just-world hypothesis|Just-world_fallacy|p|We want to believe that people get what they deserve.|"She must have done something to get fired."
Argument from fallacy||b|A bad argument for something doesn't make the thing false.|He defended it terribly, so you concluded he was wrong.
Authority bias||w|We trust an opinion more because of who holds it.|The surgeon says it, so nobody in the room mentions that it's the other knee.
Automation bias||w|We trust the machine over our own eyes.|The navigation says turn left. There's a lake on the left.
Bandwagon effect||m|The more people do something, the more people do it.|Two restaurants, one full and one empty. You queue for the full one.
Placebo effect|Placebo|s|Expecting a treatment to help can itself make us feel better.|The headache fades minutes after the pill, long before it could have worked.
> We imagine that people and things we know or like are better
Out-group homogeneity bias|Out-group_homogeneity|p|They are all alike. We are all individuals.|Teenagers are all the same, unless you happen to be one.
Cross-race effect||p|We recognise faces from the ethnic group we grew up around more easily than others.|Eyewitnesses misidentify strangers from other groups more often, sometimes with terrible results.
In-group favoritism||p|We treat people from our own group better, even when the group means nothing.|Split strangers by coin toss and they'll soon prefer their own half.
Halo effect||p|One good trait colours our view of all the others.|She's well dressed and charming, so she's probably good at her job too.
Cheerleader effect||p|People look more attractive in a group than alone.|Everyone in the band photo is gorgeous. Seen one by one, less so.
Positivity effect|Socioemotional_selectivity_theory|r|With age, we pay more attention to the good than to the bad.|Your grandmother tells the story of the terrible trip, and it's all about the sunset.
Not invented here||w|We reject ideas and products because they come from outside.|The team spends six months building what it could have bought on Tuesday.
Reactive devaluation||w|A proposal loses value because the other side made it.|You'd have been happy with this deal, until they offered it.
Well-traveled road effect|Well_travelled_road_effect|r|Familiar routes feel shorter than unfamiliar ones.|The way there takes for ever, but by the tenth time you hardly notice it.
> We simplify probabilities and numbers to make them easier to think about
Mental accounting||m|We treat money differently depending on where it came from or what it's for.|The tax refund goes on a treat while the overdraft keeps running.
Appeal to probability fallacy|Appeal_to_probability|b|Because something could happen, we take it as certain that it will.|Anything can be hacked, so why bother with a password.
Normalcy bias||w|We underestimate a disaster because things have always been normal so far.|The fire alarm goes off, and everybody finishes their coffee.
Murphy's law||b|"Anything that can go wrong will." We remember the times it did.|The other queue is always faster. You never counted.
Zero-sum bias|Zero-sum_thinking|p|We assume that one person's gain has to be another's loss.|A colleague gets praise, and it feels as if there's less left for you.
Survivorship bias||b|We study what made it through and forget what didn't.|Every famous dropout founder is famous. The other dropouts don't give talks.
Subadditivity effect||b|The parts seem more likely than the whole they add up to.|People rate "death by cancer, heart disease or other natural causes" higher than "natural causes".
Denomination effect||m|We spend small change more easily than the same sum in one large note.|The fifty survives for weeks. Five tens are gone by Thursday.
Magic number 7±2|The_Magical_Number_Seven,_Plus_or_Minus_Two|r|Short-term memory holds only a handful of items. Newer estimates say about four.|You can hold a phone number until someone asks you the time.
> We think we know what other people are thinking
Illusion of transparency||p|We overestimate how well others can read our inner state.|You were sure the whole room could hear your heart. They thought you were calm.
Curse of knowledge||w|Once we know something, we can't imagine not knowing it.|The expert says "it's simple, really", and loses everyone in the first sentence.
Spotlight effect||s|We think people notice us far more than they do.|You spent the party hiding a stain that nobody saw.
Extrinsic incentive error|Extrinsic_incentives_bias|w|We think others are driven by money and rewards, and we by meaning.|"They're only here for the bonus. I actually care."
Illusion of external agency|List_of_cognitive_biases|s|We credit an outside force for contentment we produced ourselves.|You made peace with the flat you got, then decided fate had picked it for you.
Illusion of asymmetric insight||p|We think we understand others better than they understand us.|You can read your sister like a book. She has no idea about you, of course.
> We project our current mindset onto the past and the future
Telescoping effect||r|Recent events feel longer ago than they are, distant ones more recent.|The nineties were ten years ago. Weren't they?
Rosy retrospection||r|The past looks better from here than it did at the time.|The camping trip was magical. You've forgotten the rain, the fight and the wasps.
Hindsight bias||w|After the fact, it was obvious all along.|Everyone saw the crash coming. Nobody sold.
Outcome bias||w|We judge a decision by how it turned out, not by how it was made.|He drove home drunk, and nothing happened, so it was fine.
Moral luck||p|We blame people for results they couldn't control.|Two drivers run the same red light. Only the one who hits someone is a monster.
Declinism||b|We believe that things are getting worse and used to be better.|"Young people today." The complaint is thousands of years old.
Impact bias||s|We overestimate how strongly and how long future events will affect us.|You thought the breakup would ruin the year. It ruined the spring.
Pessimism bias|Optimism_bias#Pessimism_bias|s|We overestimate the chance that things will go badly.|The boss wants "a quick chat", and you've already drafted your CV.
Planning fallacy||w|We underestimate how long things take, even when we've done them before.|It'll be done by Friday. It was going to be done last Friday too.
Time-saving bias||b|We misjudge how much time going faster saves.|Going from 30 to 40 saves far more time per kilometre than going from 100 to 130.
Pro-innovation bias||w|We overrate a new thing's usefulness and overlook its limits.|The new tool will fix everything. So would the last one have.
Projection bias|Affective_forecasting#Projection_bias|s|We assume our future self will want what we want now.|You shop hungry and come home with food for a family of nine.
Restraint bias||s|We overestimate our power to resist temptation.|You buy the big bag, because you'll only have a few.
Self-consistency bias|List_of_cognitive_biases|r|We remember our past views as being the same as our present ones.|You were always against it. Your old messages disagree.
# fast | Need to act fast
> To act, we must feel confident that we matter and can make an impact
Overconfidence effect||s|We are more certain than we are correct.|In one study, answers that people were completely certain of were wrong about one time in five.
Social desirability bias|Social-desirability_bias|s|We give the answers that make us look good.|You told the dentist you floss every day.
Third-person effect||b|We believe the media influences other people more than ourselves.|Advertising doesn't work on you. You just happen to like that brand.
False consensus effect||p|We overestimate how many people think like us.|Everyone you know voted the same way, so how did they lose?
Hard-easy effect|Hard–easy_effect|s|We're too confident on hard tasks and not confident enough on easy ones.|You underrated your driving test and overrated your chances at chess.
Lake Wobegon effect|Illusory_superiority|s|Named after a fictional town "where all the children are above average".|Every parent at the school gate has a gifted child.
Dunning-Kruger effect|Dunning–Kruger_effect|s|People with little skill in something tend to overrate how good they are at it. How much of this is a statistical artefact is still debated.|One weekend of tutorials, and you have notes for the professionals.
Egocentric bias||s|We lean on our own perspective and overrate our share in things.|Ask two flatmates how much of the cleaning they do. It adds up to 140%.
Optimism bias||s|Bad things happen, but to other people.|You know the divorce rate. Nobody quotes it in their wedding speech.
Forer effect|Barnum_effect|s|We accept vague descriptions as uncannily accurate portraits of ourselves.|"You're outgoing at times, but reserved at others." How did they know?
Barnum effect||s|Another name for the Forer effect: statements that fit everyone feel tailor-made.|The personality test got you exactly right. It got everyone exactly right.
Self-serving bias||s|Success is our doing. Failure is somebody else's.|You got an A. The teacher gave you a D.
Actor-observer bias|Actor–observer_asymmetry|p|We explain our own actions by the situation, other people's by their character.|You're late because of traffic. He's late because he's unreliable.
Illusion of control||s|We think we influence things that are down to chance.|You throw the dice harder when you need a six.
Illusory superiority||s|We overrate our own qualities compared with other people's.|In a US study, 93% believed they were better drivers than the median.
Fundamental attribution error||p|We explain what people do by who they are and overlook their situation.|The waiter is rude. Or he's on his eleventh hour.
Defensive attribution hypothesis||p|The more an accident could happen to us, the more we need someone to blame.|"I'd never have parked there", you say, and feel a little safer.
Trait ascription bias||p|We see ourselves as many-sided and others as predictable.|You have moods. Your colleague has a personality.
Effort justification||s|The harder something was to get, the more we value it.|The hike was awful and the view was fog. "Totally worth it."
Risk compensation||s|Feeling safer, we take more risks.|With the helmet on, you take the steep trail.
Peltzman effect|Risk_compensation#Peltzman_effect|b|Safety rules can lose some of their benefit because people grow careless.|Named after an economist who argued that seat belts made drivers bolder.
> To stay focused, we favour the immediate, relatable thing in front of us
Hyperbolic discounting||m|We prefer a smaller reward now to a larger one later, and later change our minds.|The gym membership starts next month. Next month has said the same.
Appeal to novelty||m|Newer is taken to mean better.|Your phone works perfectly, and then the new one is announced.
Identifiable victim effect||b|One person with a name moves us more than a thousand without.|A child in a well gets round-the-clock news. A famine gets a paragraph.
> To get things done, we complete what we've invested time and energy in
Sunk cost fallacy|Sunk_cost|m|We carry on because of what we've already spent, not because of what's ahead.|The film is terrible, but you've paid for the ticket.
Irrational escalation|Escalation_of_commitment|w|Having justified a course of action, we do more of it despite the evidence.|Two people at an auction, both far past the price of the thing.
Escalation of commitment||w|We put more into a failing plan, because stopping would admit the mistake.|The project is over budget and pointless, so it gets another year.
Generation effect||r|We remember what we came up with ourselves better than what we read.|Your own clumsy summary sticks. The textbook's perfect one doesn't.
Loss aversion||m|Losing something hurts more than gaining the same thing pleases.|Finding a twenty is nice. Losing one spoils the afternoon.
IKEA effect||m|We overvalue what we built ourselves.|It wobbles a little, but you'd never sell that shelf.
Unit bias|List_of_cognitive_biases|m|One portion feels like the right amount, whatever its size.|You finish the plate. It was a very big plate.
Zero-risk bias||m|We'd rather remove a small risk completely than shrink a big one by more.|You pay extra to be entirely safe from something that was never going to happen.
Disposition effect||m|Investors sell their winners too early and hold on to their losers.|You'll sell once it's back to what you paid.
Pseudocertainty effect||m|We treat an outcome as certain when it's only certain within one stage of a gamble.|"Guaranteed prize for every finalist." You aren't a finalist.
Processing difficulty effect|List_of_cognitive_biases|r|What takes more effort to read and think through is remembered better.|The paragraph you had to read three times is the one you can still explain.
Endowment effect||m|Things become more valuable the moment they're ours.|You wouldn't pay 40 for that old bike, and you won't sell it for less than 150.
Backfire effect|Confirmation_bias|b|Contrary evidence can make us believe even more firmly. Later studies found this to be rare.|You send your uncle a fact check, and he sends you four more links.
> To avoid mistakes, we protect our autonomy and status and shun irreversible decisions
System justification||p|We defend the existing order, even when it works against us.|"That's just how things are done here."
Reverse psychology||p|Pushing for the opposite of what we want, and getting what we want. A tactic, rather than a bias.|"You probably wouldn't like it." Now the child has to try it.
Reactance|Reactance_(psychology)|p|When someone limits our freedom, we want exactly what's forbidden.|"Do not touch." You hadn't been going to.
Decoy effect||m|A third, clearly worse option makes one of the others look better.|Small 3, medium 6.50, large 7. Nobody is meant to buy the medium.
Social comparison bias||w|We dislike and hold back people who compete with our own strengths.|You'd recommend anyone for the team, except the one who's good at your job.
Status quo bias||m|We prefer things to stay as they are.|You still pay the tariff you chose nine years ago.
> We favour options that look simple and complete over complex, ambiguous ones
Ambiguity bias|Ambiguity_effect|m|We avoid options when we don't know the odds.|You order the usual, because the special might be anything.
Information bias|Information_bias_(psychology)|w|We want more information even when it can't change what we'll do.|One more report before the decision that everyone has already made.
Belief bias||b|We judge an argument by whether we like its conclusion.|The logic has a hole, but the ending is right, so you let it through.
Rhyme-as-reason effect||b|If it rhymes, it seems truer.|"An apple a day keeps the doctor away." A study of over 8,000 adults didn't find it.
Bike-shedding effect|Law_of_triviality|w|Another name for the law of triviality, after a committee debating a bike shed.|The reactor was approved in two minutes. The shed roof took an hour.
Law of triviality||w|Groups spend the most time on the least important things, because everyone understands them.|An hour on the logo, five minutes on the budget.
Conjunction fallacy||b|A detailed story feels more likely than a general one, though it can't be.|"A flood kills a thousand" seems less likely than "an earthquake causes a flood that kills a thousand".
Occam's razor||w|The explanation with the fewest assumptions is a good place to start. A useful rule, unless simple gets mistaken for true.|The site is down. It's more likely the config than a foreign power.
Less-is-better effect||m|A smaller but perfect set seems better than a larger, flawed one, until we compare them.|24 intact plates look worth more than 31 intact ones with nine broken ones thrown in.
# memory | What should we remember?
> We edit and reinforce memories after the fact
Misattribution of memory||r|We remember the content, but attach it to the wrong source.|"You told me that." It was a podcast.
Source confusion|Misattribution_of_memory|r|We mix up where a memory came from, sometimes even whether we lived it.|Is that a childhood memory, or a photo you've seen a hundred times?
Cryptomnesia||r|A forgotten memory returns and passes for an original idea.|You write a wonderful melody. It's already somebody's wonderful melody.
False memory||r|We remember things that never happened.|Many people recall the Monopoly man's monocle. He never had one.
Suggestibility||r|We take in other people's suggestions as if they were our own memories.|"Remember how you got lost at the fair?" After the third telling, you do.
Spacing effect||r|We remember more when we learn in several sittings instead of one.|Ten minutes a day for a week beats seventy minutes on Sunday night.
> We discard specifics to form generalities
Implicit associations|Implicit-association_test|p|Concepts are linked in memory, and the links steer us without our noticing.|You hear "nurse" and picture a woman before you've thought about it.
Implicit stereotypes|Implicit_stereotype|p|Stereotypes affect our judgement even when we reject them.|The same CV gets fewer calls with a foreign-sounding name.
Stereotypical bias|Implicit_stereotype|r|Memory bends towards the stereotype.|Recalling the story later, you've turned the engineer into a man.
Prejudice||p|We've made up our minds about someone before we've met them.|You've seen the tattoo and closed the case.
Negativity bias||r|Unpleasant memories stay more vivid than neutral ones.|You've forgotten a thousand uneventful flights, but not the one with turbulence.
Fading affect bias||r|The feelings attached to bad memories fade faster than those attached to good ones.|You can laugh about the wedding speech now. It took a while.
> We reduce events and lists to their key elements
Peak-end rule|Peak–end_rule|r|We judge an experience by its most intense moment and its ending.|A lovely holiday, then nine hours at the airport. "It was all right."
Leveling and sharpening||r|Retelling a story, we drop some details and exaggerate others.|The fish gets bigger, and the friend who actually caught it disappears.
Misinformation effect||r|What we learn after an event changes our memory of the event.|Asked how fast the cars were going when they "smashed", witnesses recall higher speeds.
Serial recall effect|Recall_(memory)#Serial_recall|r|We remember a list best in its original order.|What comes before R in the alphabet? You just started singing.
List-length effect|Recall_(memory)|r|From a longer list we remember more items, but a smaller share of them.|You forget one of five things at the shop, and nine of twenty.
Duration neglect||r|How long something lasted barely affects how we remember it.|Two weeks at the beach and one week at the beach leave the same memory.
Modality effect||r|How well we remember depends on whether we heard it or read it.|You remember the end of a list better if someone read it out to you.
Memory inhibition||r|Forgetting some things helps us remember others.|You can recall today's parking spot because yesterday's has been pushed aside.
Primacy effect|Serial-position_effect#Primacy_effect|r|The first items in a list stick better than the middle.|You remember the first person you were introduced to, then it's a blur.
Recency effect|Serial-position_effect#Recency_effect|r|The last items stick, because they're still in short-term memory.|In the yearly review, only November seems to have happened.
Part-list cueing effect|Memory_inhibition#Part-set_cuing_effect|r|Being given part of a list makes it harder to recall the rest.|Someone names five of the seven dwarfs, and now you'll never get the others.
Serial-position effect||r|We remember the beginning and the end of a list, and lose the middle.|Of ten job candidates, the fifth and sixth have a problem.
Suffix effect|List_of_cognitive_biases|r|One irrelevant word at the end of a spoken list wipes out the last items.|"Milk, eggs, bread, okay?" And the bread is gone.
> We store memories differently based on how they were experienced
Levels of processing effect|Levels_of_Processing_model|r|The more deeply we think about something, the better it stays.|Highlighting the page does little. Explaining it to a friend does a lot.
Absent-mindedness||r|We forget because we weren't paying attention in the first place.|You find the keys in the fridge, next to the milk.
Testing effect||r|Trying to recall something teaches more than reading it again.|Flashcards beat the highlighter.
Next-in-line effect||r|We barely remember what was said just before our own turn.|In the round of introductions, the person before you has no name.
Google effect||r|We forget what we know we can look up.|You know no phone number by heart except the one from your childhood.
Tip of the tongue|Tip_of_the_tongue|r|We know that we know it, and still can't get it out.|It starts with a B. He was in that film. With the boat.
`;

/* Entries that are easily confused with, or worth reading next to, each other. */
window.BIAS_LINKS = [
  "Availability heuristic, Neglect of probability, Base rate fallacy, Negativity bias",
  "Frequency illusion, Baader-Meinhof phenomenon, Attentional bias, Recency illusion",
  "Illusory truth effect, Mere-exposure effect, Rhyme-as-reason effect, Continued influence effect",
  "Empathy gap, Projection bias, Restraint bias",
  "Omission bias, Status quo bias, Loss aversion",
  "Von Restorff effect, Bizarreness effect, Humor effect, Picture superiority effect",
  "Self-relevance effect, Generation effect, Levels of processing effect, Processing difficulty effect",
  "Anchoring, Framing effect, Contrast effect, Decoy effect",
  "Distinction bias, Less-is-better effect, Contrast effect",
  "Focusing effect, Impact bias, Anchoring",
  "Money illusion, Mental accounting, Denomination effect",
  "Weber-Fechner law, Contrast effect, Time-saving bias",
  "Confirmation bias, Congruence bias, Selective perception, Belief bias, Backfire effect",
  "Post-purchase rationalization, Choice-supportive bias, Effort justification, Sunk cost fallacy",
  "Observer-expectancy effect, Experimenter's bias, Expectation bias, Observer effect, Placebo effect",
  "Semmelweis reflex, Not invented here, Conservatism, Status quo bias",
  "Ostrich effect, Normalcy bias, Optimism bias",
  "Subjective validation, Forer effect, Barnum effect",
  "Bias blind spot, Naïve realism, Naïve cynicism, Illusion of asymmetric insight",
  "Clustering illusion, Illusory correlation, Pareidolia, Insensitivity to sample size",
  "Gambler's fallacy, Hot-hand fallacy, Illusion of control, Clustering illusion",
  "Anecdotal fallacy, Survivorship bias, Identifiable victim effect, Insensitivity to sample size",
  "Illusion of validity, Overconfidence effect, Halo effect",
  "Pareidolia, Anthropomorphism, Illusion of external agency",
  "Group attribution error, Ultimate attribution error, Stereotyping, Essentialism, Out-group homogeneity bias",
  "Moral credential effect, Risk compensation, Peltzman effect",
  "Just-world hypothesis, System justification, Defensive attribution hypothesis, Moral luck",
  "Authority bias, Automation bias, Bandwagon effect",
  "In-group favoritism, Out-group homogeneity bias, Cross-race effect, Ultimate attribution error",
  "Reactive devaluation, Zero-sum bias, Not invented here, Naïve cynicism",
  "Halo effect, Cheerleader effect, Positivity effect",
  "Subadditivity effect, Conjunction fallacy, Base rate fallacy",
  "Magic number 7±2, List-length effect, Serial-position effect",
  "Curse of knowledge, Illusion of transparency, Spotlight effect, Hindsight bias",
  "Extrinsic incentive error, Naïve cynicism, Third-person effect",
  "Rosy retrospection, Declinism, Fading affect bias, Telescoping effect",
  "Hindsight bias, Outcome bias, Moral luck",
  "Planning fallacy, Optimism bias, Overconfidence effect",
  "Pessimism bias, Negativity bias, Murphy's law",
  "Pro-innovation bias, Appeal to novelty, Bandwagon effect",
  "Self-consistency bias, Choice-supportive bias, Hindsight bias",
  "Dunning-Kruger effect, Illusory superiority, Lake Wobegon effect, Hard-easy effect, Overconfidence effect",
  "Egocentric bias, False consensus effect, Spotlight effect, Self-serving bias",
  "Fundamental attribution error, Actor-observer bias, Trait ascription bias, Self-serving bias",
  "Hyperbolic discounting, Projection bias, Restraint bias",
  "Sunk cost fallacy, Escalation of commitment, Irrational escalation, Loss aversion",
  "Loss aversion, Endowment effect, Disposition effect, Status quo bias",
  "IKEA effect, Endowment effect, Effort justification, Not invented here",
  "Zero-risk bias, Pseudocertainty effect, Ambiguity bias",
  "Reactance, Reverse psychology, Backfire effect",
  "Law of triviality, Bike-shedding effect, Information bias",
  "Social comparison bias, Zero-sum bias, Illusory superiority",
  "Masked-man fallacy, Argument from fallacy, Appeal to probability fallacy, Belief bias",
  "Occam's razor, Conjunction fallacy, Functional fixedness",
  "Unit bias, Denomination effect, Context effect",
  "False memory, Misinformation effect, Suggestibility, Confabulation, Source confusion",
  "Misattribution of memory, Source confusion, Cryptomnesia",
  "Spacing effect, Testing effect, Generation effect, Levels of processing effect",
  "Implicit associations, Implicit stereotypes, Stereotypical bias, Prejudice, Stereotyping",
  "Peak-end rule, Duration neglect, Fading affect bias",
  "Leveling and sharpening, Misinformation effect, Stereotypical bias",
  "Serial-position effect, Primacy effect, Recency effect, Suffix effect, Next-in-line effect",
  "Serial recall effect, Modality effect, Part-list cueing effect, Memory inhibition",
  "Cue-dependent forgetting, Tip of the tongue, Mood-congruent memory bias, Context effect",
  "Google effect, Absent-mindedness, Next-in-line effect",
  "Social desirability bias, Observer effect, Bandwagon effect",
  "Well-traveled road effect, Mere-exposure effect, Telescoping effect",
];
