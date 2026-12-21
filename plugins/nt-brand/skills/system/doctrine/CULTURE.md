# How we _work_ at NoTambourine

When a client asks us to rebuild the homepage, the homepage is your
responsibility. That includes figuring out what nobody thought to put in the
ticket.

## Spend the time doing the work

Consider two ways to spend 160 hours on a project.

One team spends 140 hours figuring out what to build, designing it, estimating
it, coordinating it and reporting on it. An engineer spends the remaining 20
hours building it.

Give a senior engineer the same 160 hours. They'll spend some of that time
figuring out what to build. They'll talk to people, try things, change their
mind and occasionally write something they'll throw away.

They can get quite a bit wrong and still come out ahead.

That's the bet we've made with the company. It's why we're particular about who
we hire. Each of us leads work directly with the client and uses AI throughout
the job. That goes for the people running the company too. Read the work
yourself before you weigh in.

## Start with something you can finish

Someone may have spent months getting the business to agree on the direction
you've just been introduced to. Find out what they know before you reopen a
decision.

Take the epic as the client described it. Pick a small change you can get into
production while you're getting acquainted. You'll learn who knows the system,
how reviews work and where a release can get stuck.

Use the client's process. If there isn't one, it's your job to give the work
enough structure to keep moving. Follow it through until someone else has to
act. When every change waits on the same review, find out what it catches and
whether there's a quicker way to catch it.

## Make the call when you can undo it

Within the agreed scope, use your judgment. Here are two ways to tell people
what you have in mind.

- UNODIR (unless otherwise directed). "We're going ahead with the homepage
  unless we hear otherwise."
- Veto. "We're starting with the homepage. Let us know if the cart should go
  first."

If you can try four things in the time it takes to get an answer, you only have
to be right once to break even. Keep changes small enough to correct in a
follow-up. Ask for help as soon as you hit a real constraint.

If you can't undo a change in an hour, ask first, get a review and test it. Take
that same care with data migrations, sign-in and permissions, billing and
payments, and public launches.

## Tell people what the wait costs

When somebody asks for another round of analysis, tell them who it'll take, how
long and what slips. "We can get you a better answer by Friday if both engineers
spend tomorrow on it. That pushes the launch to Tuesday."

Now they can decide whether it's worth it. If the decision stalls, put the cost
of waiting in the same thread. It's easy to find the person who approved a bad
release. Try finding the person responsible for the three weeks nobody made a
decision.

## Write down what the next person will need

Give one update per epic in the client's terms. "Homepage is halfway done. No
blockers. Still on for Thursday." A link to the preview helps. A tally of story
points doesn't.

Sometimes a call settles a question faster. Put the decision and the reason in
the issue or pull request afterward, where someone can find it and disagree with
you.

Be generous with the details of your own mistakes. We value an honest
postmortem. If the next engineer could run into the same problem, put the fix in
the playbook they'll be using.

[What clients can expect from us](SOUL.md)
